"""
AI provider failover manager.

Implements:
  1. Circuit breaker — stops calling a provider after consecutive failures
  2. Provider rotation — tries next provider when current fails
  3. Quota tracking — tracks token usage per provider, shifts on exhaustion
  4. Model fallback — within a provider, falls back to smaller models
  5. Retry with backoff — transient errors get exponential retries

All state is in-memory (process-level). For multi-process deployments,
swap the stores for Redis-backed implementations.
"""

from __future__ import annotations

import logging
import time
from dataclasses import dataclass, field

from .providers import (
    BaseProvider,
    ProviderError,
    ProviderResponse,
    TokenUsage,
    get_available_providers,
    get_provider,
)

logger = logging.getLogger(__name__)


# ─── Circuit breaker ────────────────────────────────────────────────────────

@dataclass
class CircuitState:
    """Per-provider circuit breaker state."""
    failure_count: int = 0
    last_failure_time: float = 0.0
    is_open: bool = False
    # After this many consecutive failures, circuit opens
    failure_threshold: int = 3
    # Seconds to wait before trying again (half-open)
    recovery_timeout: float = 60.0

    def record_failure(self):
        self.failure_count += 1
        self.last_failure_time = time.monotonic()
        if self.failure_count >= self.failure_threshold:
            self.is_open = True
            logger.warning(
                'Circuit OPEN for provider after %d failures',
                self.failure_count,
            )

    def record_success(self):
        self.failure_count = 0
        self.is_open = False

    def allow_request(self) -> bool:
        if not self.is_open:
            return True
        # Half-open: allow one request after recovery timeout
        elapsed = time.monotonic() - self.last_failure_time
        if elapsed >= self.recovery_timeout:
            logger.info('Circuit half-open, allowing probe request')
            return True
        return False


# ─── Quota tracker ──────────────────────────────────────────────────────────

@dataclass
class QuotaWindow:
    """Tracks token usage in a rolling window."""
    input_tokens: int = 0
    output_tokens: int = 0
    request_count: int = 0
    window_start: float = field(default_factory=time.monotonic)
    # Reset window after this many seconds
    window_duration: float = 60.0
    # Max tokens per window (provider-dependent, conservative defaults)
    max_input_tokens: int = 500_000
    max_output_tokens: int = 100_000
    max_requests: int = 100

    def record(self, usage: TokenUsage):
        now = time.monotonic()
        if now - self.window_start > self.window_duration:
            self.reset()
        self.input_tokens += usage.input_tokens
        self.output_tokens += usage.output_tokens
        self.request_count += 1

    def is_exhausted(self) -> bool:
        now = time.monotonic()
        if now - self.window_start > self.window_duration:
            self.reset()
        return (
            self.input_tokens >= self.max_input_tokens
            or self.output_tokens >= self.max_output_tokens
            or self.request_count >= self.max_requests
        )

    def reset(self):
        self.input_tokens = 0
        self.output_tokens = 0
        self.request_count = 0
        self.window_start = time.monotonic()


# ─── Failover manager ──────────────────────────────────────────────────────

class FailoverManager:
    """
    Orchestrates provider calls with automatic failover.

    Usage:
        manager = FailoverManager()
        response = manager.run(messages, tools, user)
    """

    def __init__(self, preferred_order: list[str] | None = None):
        available = get_available_providers()
        if not available:
            raise RuntimeError('No AI providers configured with API keys')

        # Priority: preferred > settings.AI_PROVIDER > available
        self._preferred = preferred_order or []
        self._provider_order = self._build_order(available)
        self._circuits: dict[str, CircuitState] = {}
        self._quotas: dict[str, QuotaWindow] = {}
        self._provider_cache: dict[str, BaseProvider] = {}

        logger.info('Failover order: %s', self._provider_order)

    def _build_order(self, available: list[str]) -> list[str]:
        """Merge preferred order with available providers."""
        ordered = []
        for p in self._preferred:
            if p in available:
                ordered.append(p)
        for p in available:
            if p not in ordered:
                ordered.append(p)
        return ordered

    def _get_circuit(self, name: str) -> CircuitState:
        if name not in self._circuits:
            self._circuits[name] = CircuitState()
        return self._circuits[name]

    def _get_quota(self, name: str) -> QuotaWindow:
        if name not in self._quotas:
            self._quotas[name] = QuotaWindow()
        return self._quotas[name]

    def _get_provider(self, name: str) -> BaseProvider:
        if name not in self._provider_cache:
            self._provider_cache[name] = get_provider(name)
        return self._provider_cache[name]

    def _is_usable(self, name: str) -> bool:
        circuit = self._get_circuit(name)
        quota = self._get_quota(name)
        return circuit.allow_request() and not quota.is_exhausted()

    def run(
        self,
        messages: list[dict],
        tools: list[dict] | None = None,
        user=None,
        max_retries: int = 1,
    ) -> tuple[ProviderResponse, str]:
        """
        Try providers in order. Returns (response, provider_name).
        Raises ProviderError if all providers fail.
        """
        last_error = None

        for provider_name in self._provider_order:
            if not self._is_usable(provider_name):
                logger.debug('Skipping %s (circuit open or quota exhausted)', provider_name)
                continue

            provider = self._get_provider(provider_name)
            circuit = self._get_circuit(provider_name)
            quota = self._get_quota(provider_name)

            # Try with model fallback within the provider
            response = self._try_with_fallback(
                provider, messages, tools, user,
                retries=max_retries,
            )

            if response is not None:
                circuit.record_success()
                quota.record(response.usage)
                logger.info(
                    'Provider %s succeeded (tokens: %d in / %d out)',
                    provider_name,
                    response.usage.input_tokens,
                    response.usage.output_tokens,
                )
                return response, provider_name

        # All providers exhausted
        raise ProviderError(
            f'All providers failed. Tried: {", ".join(self._provider_order)}',
            transient=True,
        )

    def _try_with_fallback(
        self,
        provider: BaseProvider,
        messages: list[dict],
        tools: list[dict] | None,
        user,
        retries: int = 1,
    ) -> ProviderResponse | None:
        """Try a provider, falling back to smaller models on failure."""
        circuit = self._get_circuit(provider.name)
        models_tried = set()

        for attempt in range(retries + 1):
            current_model = provider.model
            if current_model in models_tried:
                # All models in this provider tried
                break
            models_tried.add(current_model)

            try:
                logger.info(
                    'Trying %s/%s (attempt %d)',
                    provider.name, current_model, attempt + 1,
                )
                response = provider.chat(messages, tools=tools, user=user)
                return response

            except ProviderError as exc:
                logger.warning(
                    'Provider %s/%s failed: %s',
                    provider.name, current_model, exc,
                )
                last_error = exc

                if exc.quota_exceeded:
                    # Mark quota exhausted, move to next provider
                    quota = self._get_quota(provider.name)
                    quota.input_tokens = quota.max_input_tokens
                    break

                if exc.transient and attempt < retries:
                    # Exponential backoff for transient errors
                    wait = 2 ** attempt
                    logger.info('Retrying in %ds...', wait)
                    time.sleep(wait)
                    continue

                if not exc.transient:
                    # Permanent error — record failure, try smaller model
                    circuit.record_failure()
                    if len(provider.models) > 1:
                        provider.rotate_model()
                    continue

                # Transient but no retries left
                circuit.record_failure()
                break

            except Exception as exc:
                logger.exception('Unexpected error from %s: %s', provider.name, exc)
                circuit.record_failure()
                last_error = ProviderError(f'Unexpected: {exc}')
                break

        return None

    def get_status(self) -> dict:
        """Return current state of all providers for debugging/monitoring."""
        status = {}
        for name in self._provider_order:
            circuit = self._get_circuit(name)
            quota = self._get_quota(name)
            provider = self._get_provider(name)
            status[name] = {
                'model': provider.model,
                'circuit_open': circuit.is_open,
                'failure_count': circuit.failure_count,
                'quota_tokens_in': quota.input_tokens,
                'quota_tokens_out': quota.output_tokens,
                'quota_requests': quota.request_count,
                'usable': self._is_usable(name),
            }
        return status
