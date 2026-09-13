"""
Unified AI provider interface.

Each provider implements the same contract:
  chat(messages, tools, user) -> ProviderResponse

ProviderResponse contains:
  text: str | None          — narrative text from the model
  tool_calls: list[ToolCall] — tool calls the model wants to execute
  usage: TokenUsage          — token counts for quota tracking
  raw: Any                   — raw provider response for debugging

ProviderError is raised on transient or permanent failures so the
failover layer can decide whether to retry.
"""

from __future__ import annotations

import json
import logging
import time
from dataclasses import dataclass, field
from typing import Any

from django.conf import settings

logger = logging.getLogger(__name__)


# ─── Data structures ────────────────────────────────────────────────────────

@dataclass
class TokenUsage:
    input_tokens: int = 0
    output_tokens: int = 0
    total_tokens: int = 0


@dataclass
class ToolCall:
    id: str
    name: str
    arguments: dict[str, Any]


@dataclass
class ProviderResponse:
    text: str | None = None
    tool_calls: list[ToolCall] = field(default_factory=list)
    usage: TokenUsage = field(default_factory=TokenUsage)
    raw: Any = None


class ProviderError(Exception):
    """Raised when a provider call fails. transient=True means retryable."""

    def __init__(self, message: str, transient: bool = False, quota_exceeded: bool = False):
        super().__init__(message)
        self.transient = transient
        self.quota_exceeded = quota_exceeded


# ─── Base class ─────────────────────────────────────────────────────────────

class BaseProvider:
    name: str = 'base'
    # Ordered by quality/capability — first is preferred
    models: list[str] = []

    def __init__(self):
        self._current_model_idx = 0

    @property
    def model(self) -> str:
        return self.models[self._current_model_idx]

    def rotate_model(self) -> str:
        """Shift to the next model in the list. Returns the new model."""
        self._current_model_idx = (self._current_model_idx + 1) % len(self.models)
        logger.info('%s rotating to model %s', self.name, self.model)
        return self.model

    def chat(
        self,
        messages: list[dict],
        tools: list[dict] | None = None,
        user=None,
    ) -> ProviderResponse:
        raise NotImplementedError

    def _has_api_key(self) -> bool:
        return False


# ─── Gemini ─────────────────────────────────────────────────────────────────
# Primary provider. Gemini 3.5 Flash is the most capable free-tier model:
#   - 1M context window
#   - Native tool calling
#   - Thinking/reasoning support
#   - 15 RPM, 1500 RPD free tier
# Falls back to 2.0 Flash (older, slightly less capable but faster).

class GeminiProvider(BaseProvider):
    name = 'gemini'
    models = [
        'gemini-3.5-flash',    # Primary: frontier-level, 1M context, thinking
        'gemini-2.0-flash',    # Fallback: fast, solid tool calling
    ]

    def _has_api_key(self) -> bool:
        return bool(getattr(settings, 'GEMINI_API_KEY', ''))

    def chat(self, messages, tools=None, user=None) -> ProviderResponse:
        import google.generativeai as genai

        genai.configure(api_key=settings.GEMINI_API_KEY)

        system_msg = messages[0]['content'] if messages and messages[0]['role'] == 'system' else None
        conv_messages = messages if not system_msg else messages[1:]

        gemini_tools = None
        if tools:
            gemini_tools = [{'function_declarations': [
                {
                    'name': t['name'],
                    'description': t['description'],
                    'parameters': t['input_schema'],
                }
                for t in tools
            ]}]

        model = genai.GenerativeModel(
            model_name=self.model,
            system_instruction=system_msg,
            tools=gemini_tools,
        )

        chat = model.start_chat(history=[])
        for msg in conv_messages[:-1]:
            role = 'user' if msg['role'] == 'user' else 'model'
            chat.history.append({'role': role, 'parts': [msg['content']]})

        user_msg = conv_messages[-1]['content'] if conv_messages else ''
        t0 = time.monotonic()
        try:
            response = chat.send_message(user_msg)
        except Exception as exc:
            msg = str(exc).lower()
            if 'quota' in msg or '429' in msg or 'resource_exhausted' in msg:
                raise ProviderError(f'Gemini quota exceeded: {exc}', quota_exceeded=True)
            if '500' in msg or '502' in msg or '503' in msg or 'timeout' in msg:
                raise ProviderError(f'Gemini transient error: {exc}', transient=True)
            raise ProviderError(f'Gemini error: {exc}')

        elapsed = time.monotonic() - t0
        logger.info('Gemini %s responded in %.2fs', self.model, elapsed)

        text = None
        tool_calls = []
        for part in response.parts:
            if hasattr(part, 'text') and part.text:
                text = part.text
            elif hasattr(part, 'function_call') and part.function_call:
                fc = part.function_call
                tool_calls.append(ToolCall(
                    id=f'tc-{len(tool_calls)}',
                    name=fc.name,
                    arguments=dict(fc.args) if fc.args else {},
                ))

        usage = TokenUsage()
        if hasattr(response, 'usage_metadata') and response.usage_metadata:
            um = response.usage_metadata
            usage = TokenUsage(
                input_tokens=getattr(um, 'prompt_token_count', 0),
                output_tokens=getattr(um, 'candidates_token_count', 0),
                total_tokens=getattr(um, 'total_token_count', 0),
            )

        return ProviderResponse(text=text, tool_calls=tool_calls, usage=usage, raw=response)

    def send_tool_result(self, chat, tool_call_id: str, tool_name: str, result: dict) -> ProviderResponse:
        """Send a tool result back to Gemini for a follow-up narrative."""
        import google.generativeai as genai
        try:
            resp = chat.send_message(
                genai.protos.Part(
                    function_response=genai.protos.FunctionResponse(
                        name=tool_name,
                        response={'result': result},
                    )
                )
            )
            text = None
            for part in resp.parts:
                if hasattr(part, 'text') and part.text:
                    text = part.text
            usage = TokenUsage()
            if hasattr(resp, 'usage_metadata') and resp.usage_metadata:
                um = resp.usage_metadata
                usage = TokenUsage(
                    input_tokens=getattr(um, 'prompt_token_count', 0),
                    output_tokens=getattr(um, 'candidates_token_count', 0),
                    total_tokens=getattr(um, 'total_token_count', 0),
                )
            return ProviderResponse(text=text, usage=usage, raw=resp)
        except Exception as exc:
            raise ProviderError(f'Gemini tool result follow-up failed: {exc}', transient=True)


# ─── NVIDIA NIM ─────────────────────────────────────────────────────────────
# Free tier: 40 RPM, no per-token billing. Strong open models.
#
# Model quality notes:
#   nemotron-3-super-120b-a12b  — Best NIM model for agentic tasks. 120B params
#     (12B active MoE), 1M context, MTP for fast generation, leading tool calling.
#   nemotron-3-nano             — Fast 30B MoE, 1M context, good reasoning.
#     4x faster throughput than previous gen. Great for high-volume sub-agents.
#   muse-glimmer-30b            — Multimodal (text+image), 128K context, native
#     tool calling with reasoning parsers. Distilled from Muse Spark.
#   llama-3.1-70b-instruct      — Solid general-purpose fallback, 8K context.

class NIMProvider(BaseProvider):
    name = 'nim'
    models = [
        'nvidia/nemotron-3-super-120b-a12b',       # Best: agentic reasoning, tool calling
        'nvidia/nemotron-3-nano',                   # Fast: high throughput MoE
        'meta/muse-glimmer-30b',                    # Multimodal: text+image, reasoning
        'meta/llama-3.1-70b-instruct',             # Fallback: reliable general-purpose
    ]
    endpoint = 'https://integrate.api.nvidia.com/v1/chat/completions'

    def _has_api_key(self) -> bool:
        return bool(getattr(settings, 'NIM_API_KEY', ''))

    def chat(self, messages, tools=None, user=None) -> ProviderResponse:
        import httpx

        nim_tools = None
        if tools:
            nim_tools = [
                {
                    'type': 'function',
                    'function': {
                        'name': t['name'],
                        'description': t['description'],
                        'parameters': t['input_schema'],
                    },
                }
                for t in tools
            ]

        headers = {
            'Authorization': f'Bearer {settings.NIM_API_KEY}',
            'Content-Type': 'application/json',
        }
        payload = {
            'model': self.model,
            'messages': messages,
            'tools': nim_tools,
            'tool_choice': 'auto' if nim_tools else None,
            'max_tokens': 1024,
        }

        t0 = time.monotonic()
        try:
            with httpx.Client(timeout=30) as client:
                resp = client.post(self.endpoint, headers=headers, json=payload)
                resp.raise_for_status()
                data = resp.json()
        except httpx.HTTPStatusError as exc:
            code = exc.response.status_code
            if code == 429:
                raise ProviderError('NIM rate limited', quota_exceeded=True)
            if code >= 500:
                raise ProviderError(f'NIM server error {code}', transient=True)
            raise ProviderError(f'NIM HTTP {code}')
        except Exception as exc:
            msg = str(exc).lower()
            if 'timeout' in msg or 'connect' in msg:
                raise ProviderError(f'NIM transient error: {exc}', transient=True)
            raise ProviderError(f'NIM error: {exc}')

        elapsed = time.monotonic() - t0
        logger.info('NIM %s responded in %.2fs', self.model, elapsed)

        choice = data['choices'][0]
        message = choice['message']
        text = message.get('content') or None
        tool_calls = []
        for tc in message.get('tool_calls', []):
            fn = tc['function']
            try:
                args = json.loads(fn['arguments'])
            except Exception:
                args = {}
            tool_calls.append(ToolCall(id=tc['id'], name=fn['name'], arguments=args))

        usage_data = data.get('usage', {})
        usage = TokenUsage(
            input_tokens=usage_data.get('prompt_tokens', 0),
            output_tokens=usage_data.get('completion_tokens', 0),
            total_tokens=usage_data.get('total_tokens', 0),
        )

        return ProviderResponse(text=text, tool_calls=tool_calls, usage=usage, raw=data)

    def send_tool_results(self, messages: list[dict], tool_results: list[dict]) -> ProviderResponse:
        """Send tool results back to NIM for a follow-up narrative."""
        import httpx

        messages.extend(tool_results)
        headers = {
            'Authorization': f'Bearer {settings.NIM_API_KEY}',
            'Content-Type': 'application/json',
        }
        payload = {
            'model': self.model,
            'messages': messages,
            'max_tokens': 512,
        }
        try:
            with httpx.Client(timeout=30) as client:
                resp = client.post(self.endpoint, headers=headers, json=payload)
                resp.raise_for_status()
                data = resp.json()
            text = data['choices'][0]['message'].get('content') or None
            usage_data = data.get('usage', {})
            usage = TokenUsage(
                input_tokens=usage_data.get('prompt_tokens', 0),
                output_tokens=usage_data.get('completion_tokens', 0),
                total_tokens=usage_data.get('total_tokens', 0),
            )
            return ProviderResponse(text=text, usage=usage, raw=data)
        except Exception as exc:
            raise ProviderError(f'NIM follow-up failed: {exc}', transient=True)


# ─── Groq ───────────────────────────────────────────────────────────────────
# Free tier: 30 RPM, 14400 RPD. Fastest inference (LPU).
#
# Model quality notes:
#   llama-3.3-70b-versatile   — Best free Groq model. 131K context, strong tool
#     calling, 330 tok/s. The workhorse.
#   openai/gpt-oss-120b       — 131K, strong reasoning and code. Newer.
#   qwen/qwen3.6-27b          — 131K, good all-rounder, 60 RPM free tier.
#   openai/gpt-oss-20b        — 131K, lightweight, fast. Good for simple tasks.

class GroqProvider(BaseProvider):
    name = 'groq'
    models = [
        'llama-3.3-70b-versatile',     # Best: fast, 131K, strong tool calling
        'openai/gpt-oss-120b',         # Strong reasoning, 131K
        'qwen/qwen3.6-27b',            # Solid all-rounder, 60 RPM free
        'openai/gpt-oss-20b',          # Lightweight fallback
    ]

    def _has_api_key(self) -> bool:
        return bool(getattr(settings, 'GROQ_API_KEY', ''))

    def chat(self, messages, tools=None, user=None) -> ProviderResponse:
        from groq import Groq

        client = Groq(api_key=settings.GROQ_API_KEY)

        groq_tools = None
        if tools:
            groq_tools = [
                {
                    'type': 'function',
                    'function': {
                        'name': t['name'],
                        'description': t['description'],
                        'parameters': t['input_schema'],
                    },
                }
                for t in tools
            ]

        t0 = time.monotonic()
        try:
            response = client.chat.completions.create(
                model=self.model,
                messages=messages,
                tools=groq_tools,
                tool_choice='auto' if groq_tools else None,
                max_tokens=1024,
            )
        except Exception as exc:
            msg = str(exc).lower()
            if 'rate' in msg or '429' in msg or 'quota' in msg:
                raise ProviderError(f'Groq quota/rate limit: {exc}', quota_exceeded=True)
            if '500' in msg or '502' in msg or '503' in msg or 'timeout' in msg:
                raise ProviderError(f'Groq transient error: {exc}', transient=True)
            raise ProviderError(f'Groq error: {exc}')

        elapsed = time.monotonic() - t0
        logger.info('Groq %s responded in %.2fs', self.model, elapsed)

        choice = response.choices[0]
        text = choice.message.content or None
        tool_calls = []
        if choice.message.tool_calls:
            for tc in choice.message.tool_calls:
                fn = tc.function
                try:
                    args = json.loads(fn.arguments)
                except Exception:
                    args = {}
                tool_calls.append(ToolCall(id=tc.id, name=fn.name, arguments=args))

        usage = TokenUsage()
        if response.usage:
            usage = TokenUsage(
                input_tokens=response.usage.prompt_tokens,
                output_tokens=response.usage.completion_tokens,
                total_tokens=response.usage.total_tokens,
            )

        return ProviderResponse(text=text, tool_calls=tool_calls, usage=usage, raw=response)

    def send_tool_results(self, client, messages: list[dict], tool_results: list[dict]) -> ProviderResponse:
        """Send tool results back to Groq for a follow-up narrative."""
        messages.extend(tool_results)
        try:
            final = client.chat.completions.create(
                model=self.model,
                messages=messages,
                max_tokens=512,
            )
            text = final.choices[0].message.content or None
            usage = TokenUsage()
            if final.usage:
                usage = TokenUsage(
                    input_tokens=final.usage.prompt_tokens,
                    output_tokens=final.usage.completion_tokens,
                    total_tokens=final.usage.total_tokens,
                )
            return ProviderResponse(text=text, usage=usage, raw=final)
        except Exception as exc:
            raise ProviderError(f'Groq follow-up failed: {exc}', transient=True)


# ─── Provider registry ──────────────────────────────────────────────────────

PROVIDER_REGISTRY: dict[str, type[BaseProvider]] = {
    'gemini': GeminiProvider,
    'nim': NIMProvider,
    'groq': GroqProvider,
}


def get_provider(name: str) -> BaseProvider:
    cls = PROVIDER_REGISTRY.get(name)
    if not cls:
        raise ValueError(f'Unknown provider: {name}')
    return cls()


def get_available_providers() -> list[str]:
    """Return provider names that have API keys configured."""
    available = []
    for name, cls in PROVIDER_REGISTRY.items():
        try:
            p = cls()
            if p._has_api_key():
                available.append(name)
        except Exception:
            pass
    return available
