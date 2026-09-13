"""
Tastiq Agentic AI Service

Providers (all require API keys):
  - 'gemini'     → Gemini 2.5 Flash via Google AI API
  - 'groq'       → llama-3.3-70b-versatile via Groq API
  - 'nim'        → meta/llama-3.1-70b-instruct via NVIDIA NIM

Features:
  - Automatic failover across providers on errors/quota exhaustion
  - Circuit breaker prevents hammering dead providers
  - Model fallback within a provider (large → small)
  - Context deduplication, compression, and entity carry-forward
  - Multi-round tool calling (tool results fed back for final narrative)

All providers return:
  List[FoodChatItem] where each item is one of:
    { type: 'text', id, role, content }
    { type: 'explanation', id, title, reasons }
    { type: 'recommendation', id, meal, reason }
    { type: 'reservation_card', id, reservation }
"""

from __future__ import annotations

import json
import logging
import uuid
from typing import Any

from django.conf import settings

from .context import build_context
from .failover import FailoverManager
from .providers import ProviderError, ToolCall
from .tools import TOOL_DEFINITIONS, execute_tool

logger = logging.getLogger(__name__)

# Module-level failover manager (initialised lazily)
_failover: FailoverManager | None = None


def _get_failover() -> FailoverManager:
    global _failover
    if _failover is None:
        preferred = getattr(settings, 'AI_PROVIDER_FAILOVER_ORDER', None)
        _failover = FailoverManager(preferred_order=preferred)
    return _failover


# ─── Response builders ──────────────────────────────────────────────────────

def _text_item(content: str, role: str = 'assistant') -> dict:
    return {'type': 'text', 'id': f'msg-{uuid.uuid4().hex[:8]}', 'role': role, 'content': content}


def _explanation_item(title: str, reasons: list[str]) -> dict:
    return {'type': 'explanation', 'id': f'why-{uuid.uuid4().hex[:8]}', 'title': title, 'reasons': reasons}


def _recommendation_item(meal_data: dict, reason: str, match: int = 92) -> dict:
    food_card = {
        'id': meal_data.get('slug') or str(meal_data.get('id', '')),
        'name': meal_data.get('name', ''),
        'restaurant': meal_data.get('restaurant_name', ''),
        'image': meal_data.get('image_url') or meal_data.get('image', ''),
        'rating': float(meal_data.get('rating', 0)),
        'match': match,
        'tags': meal_data.get('tags', []),
        'description': meal_data.get('description', ''),
        'price': meal_data.get('price_display') or meal_data.get('price', ''),
    }
    return {
        'type': 'recommendation',
        'id': f'rec-{uuid.uuid4().hex[:8]}',
        'meal': food_card,
        'reason': reason,
    }


def _reservation_card_item(reservation_data: dict) -> dict:
    return {
        'type': 'reservation_card',
        'id': f'rsv-{uuid.uuid4().hex[:8]}',
        'reservation': reservation_data,
    }


# ─── System prompt ──────────────────────────────────────────────────────────

def _build_system_prompt(user=None) -> str:
    name = user.first_name if (user and user.is_authenticated) else 'there'
    return f"""You are Tastiq AI, a food and restaurant assistant. You help users find meals,
discover restaurants, and make table reservations.

You MUST use tool calls to answer food/restaurant questions — never invent data.
Always call a tool before responding to a food or restaurant query.

User: {name}

Rules:
- Keep text responses short and confident (1-2 sentences).
- Show meals/restaurants as cards via tool calls — the frontend renders them.
- For recommendations, provide 2-3 options with reasons.
- For reservations, confirm details clearly and show the reservation card.
- If a tool returns an error, explain it naturally and suggest alternatives.
- Carry context from earlier in the conversation — don't ask for info already given.
- Never refuse without first attempting a tool call.
"""


# ─── Tool call executor ─────────────────────────────────────────────────────

def _execute_tool_call(tc: ToolCall, user=None) -> dict:
    """Execute a single tool call and return the result dict."""
    return execute_tool(tc.name, tc.arguments, user=user)


def _execute_tool_calls(tool_calls: list[ToolCall], user=None) -> list[dict]:
    """Execute multiple tool calls. Returns list of {id, name, result} dicts."""
    results = []
    for tc in tool_calls:
        result = _execute_tool_call(tc, user=user)
        results.append({'id': tc.id, 'name': tc.name, 'result': result})
    return results


# ─── Tool result → FoodChatItem converter ───────────────────────────────────

def _tool_result_to_items(tool_name: str, result: dict) -> list[dict]:
    """Convert a raw tool result dict into FoodChatItem blocks."""
    items: list[dict] = []

    if 'error' in result:
        return [_text_item(f"I had trouble with that: {result['error']}")]

    if tool_name in ('search_meals', 'get_recommendations'):
        meals = result.get('meals', [])
        recs = result.get('recommendations', [])
        if recs:
            for rec in recs[:3]:
                items.append(_recommendation_item(
                    rec['meal'],
                    rec['reasons'][0] if rec.get('reasons') else 'Great match for your taste.',
                    match=rec.get('score', 90),
                ))
            items.append(_explanation_item(
                'WHY THESE FIT YOUR TASTE',
                recs[0].get('reasons', ['Matches your flavour profile'])
            ))
        elif meals:
            for meal in meals[:3]:
                items.append(_recommendation_item(
                    meal,
                    meal.get('description', 'A great choice.'),
                    match=meal.get('match', 88),
                ))

    elif tool_name == 'search_restaurants':
        restaurants = result.get('restaurants', [])
        if restaurants:
            r = restaurants[0]
            items.append(_text_item(
                f"I found {len(restaurants)} restaurant{'s' if len(restaurants) > 1 else ''} "
                f"matching your search. {r['name']} is a great option."
            ))

    elif tool_name == 'get_restaurant_availability':
        slots = result.get('available_slots', [])
        name = result.get('restaurant_name', 'the restaurant')
        date = result.get('date', 'that date')
        if slots:
            items.append(_text_item(
                f"{name} has {len(slots)} slots available on {date}: "
                f"{', '.join(slots[:5])}{'...' if len(slots) > 5 else ''}."
            ))
        else:
            items.append(_text_item(f"No slots are available at {name} on {date}."))

    elif tool_name == 'create_reservation':
        reservation = result.get('reservation')
        message = result.get('message', 'Reservation confirmed!')
        items.append(_text_item(message))
        if reservation:
            items.append(_reservation_card_item(reservation))

    elif tool_name == 'get_taste_profile':
        profile = result.get('profile', {})
        prefs = profile.get('preferences', [])
        if prefs:
            labels = [p['label'] for p in prefs[:4]]
            items.append(_explanation_item(
                'YOUR TASTE PROFILE',
                [f'You enjoy: {", ".join(labels)}',
                 f'Profile strength: {profile.get("match_score", 0)}%',
                 profile.get('summary', 'A well-rounded palate.')]
            ))
        else:
            items.append(_text_item(
                "You haven't set up your taste profile yet. "
                "Go to the Profile tab to add your preferences!"
            ))

    return items


# ─── Multi-round tool loop ──────────────────────────────────────────────────

MAX_TOOL_ROUNDS = 4  # safety limit to prevent infinite loops


def _run_with_tools(
    provider,
    messages: list[dict],
    tools: list[dict] | None,
    user,
) -> list[dict]:
    """
    Run a full agentic loop:
      1. Send messages to provider
      2. Execute any tool calls
      3. Feed results back
      4. Repeat until model produces text-only response or max rounds
    """
    items: list[dict] = []
    current_messages = list(messages)

    for round_num in range(MAX_TOOL_ROUNDS):
        try:
            response = provider.chat(current_messages, tools=tools, user=user)
        except ProviderError:
            raise
        except Exception as exc:
            raise ProviderError(f'Provider call failed: {exc}', transient=True)

        # Collect text
        if response.text:
            items.append(_text_item(response.text))

        # No tool calls — we're done
        if not response.tool_calls:
            break

        # Execute tool calls
        tool_results = _execute_tool_calls(response.tool_calls, user=user)

        # Convert tool results to items
        for tr in tool_results:
            items.extend(_tool_result_to_items(tr['name'], tr['result']))

        # Build follow-up messages for the provider
        # Append the assistant's tool call message
        assistant_content = response.text or ''
        assistant_msg: dict[str, Any] = {'role': 'assistant', 'content': assistant_content}
        if response.tool_calls:
            assistant_msg['tool_calls'] = [
                {'id': tc.id, 'type': 'function', 'function': {'name': tc.name, 'arguments': json.dumps(tc.arguments)}}
                for tc in response.tool_calls
            ]
        current_messages.append(assistant_msg)

        # Append tool results as user messages (OpenAI format)
        for tr in tool_results:
            current_messages.append({
                'role': 'tool',
                'tool_call_id': tr['id'],
                'content': json.dumps(tr['result']),
            })

    return items or [_text_item("I'm working on that for you — ask me anything about meals or restaurants.")]


# ─── Main entry point ────────────────────────────────────────────────────────

def run_agent(prompt: str, history: list[dict] | None = None, user=None) -> list[dict]:
    """
    Run the agent for a given user prompt and return a list of FoodChatItems.

    history: list of {'role': 'user'|'assistant', 'content': str} dicts
    """
    failover = _get_failover()

    # Build system prompt
    system_prompt = _build_system_prompt(user)
    messages = [{'role': 'system', 'content': system_prompt}]

    # Add conversation history (already truncated by view layer)
    if history:
        messages.extend(history)

    # Add current user prompt
    messages.append({'role': 'user', 'content': prompt})

    # Apply context management: dedup, compress, entity carry-forward
    messages = build_context(messages)

    # Run through failover manager
    try:
        response, provider_name = failover.run(
            messages=messages,
            tools=TOOL_DEFINITIONS,
            user=user,
            max_retries=1,
        )
    except ProviderError as exc:
        logger.exception('All providers failed: %s', exc)
        return [_text_item(
            "I'm having trouble connecting to my knowledge base right now. "
            "Please try again in a moment."
        )]

    # Process the response through the tool loop
    # The failover manager already ran the first call; now handle tool rounds
    items: list[dict] = []

    if response.text:
        items.append(_text_item(response.text))

    if response.tool_calls:
        # We need to continue the tool loop with the same provider
        from .providers import get_provider
        provider = get_provider(provider_name)
        # Override the provider's current model to match what was used
        provider._current_model_idx = 0  # Reset to first model (already succeeded)

        tool_items = _run_with_tools_loop(provider, messages, response, user)
        if tool_items:
            # If we got text in the initial response, keep it
            # but prefer the tool-derived items (they contain the actual content)
            text_items = [i for i in items if i['type'] == 'text']
            non_text_items = [i for i in items if i['type'] != 'text']
            items = non_text_items + tool_items + text_items

    return items or [_text_item("I'm working on that for you — ask me anything about meals or restaurants.")]


def _run_with_tools_loop(
    provider,
    messages: list[dict],
    initial_response,
    user,
) -> list[dict]:
    """Continue the tool loop from an initial response that had tool calls."""
    items: list[dict] = []
    current_messages = list(messages)
    response = initial_response

    for round_num in range(MAX_TOOL_ROUNDS):
        if not response.tool_calls:
            break

        # Execute tool calls
        tool_results = _execute_tool_calls(response.tool_calls, user=user)

        # Convert tool results to items
        for tr in tool_results:
            items.extend(_tool_result_to_items(tr['name'], tr['result']))

        # Build follow-up messages
        assistant_msg: dict[str, Any] = {'role': 'assistant', 'content': response.text or ''}
        if response.tool_calls:
            assistant_msg['tool_calls'] = [
                {'id': tc.id, 'type': 'function', 'function': {'name': tc.name, 'arguments': json.dumps(tc.arguments)}}
                for tc in response.tool_calls
            ]
        current_messages.append(assistant_msg)

        for tr in tool_results:
            current_messages.append({
                'role': 'tool',
                'tool_call_id': tr['id'],
                'content': json.dumps(tr['result']),
            })

        # Get next response from provider
        try:
            response = provider.chat(current_messages, tools=TOOL_DEFINITIONS, user=user)
        except ProviderError:
            break
        except Exception:
            break

        if response.text:
            items.append(_text_item(response.text))

    return items
