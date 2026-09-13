"""
Conversation context management.

Handles:
  1. Deduplication — removes repeated user messages or assistant responses
  2. Compression — summarises old turns to keep context window small
  3. Carry-forward — extracts key entities (restaurant, meal, date) to
     preserve intent across turns without repeating full history
  4. Token budgeting — trims history to fit within provider limits

All transformations are pure functions over message lists. No DB state.
"""

from __future__ import annotations

import hashlib
import re
from dataclasses import dataclass, field


@dataclass
class ContextBudget:
    """Token budget for a single request."""
    # Max messages to keep in full (most recent)
    max_full_turns: int = 10
    # Max tokens for compressed summary of older turns
    summary_max_tokens: int = 200
    # Approximate tokens per message (conservative estimate)
    avg_tokens_per_msg: int = 50


@dataclass
class ExtractedEntities:
    """Key entities carried forward from conversation history."""
    restaurants: list[str] = field(default_factory=list)
    meals: list[str] = field(default_factory=list)
    dates: list[str] = field(default_factory=list)
    cuisines: list[str] = field(default_factory=list)
    last_intent: str = ''  # 'recommend', 'reserve', 'search', 'info'

    def to_context_string(self) -> str:
        parts = []
        if self.restaurants:
            parts.append(f'Restaurants mentioned: {", ".join(dict.fromkeys(self.restaurants))}')
        if self.meals:
            parts.append(f'Meals discussed: {", ".join(dict.fromkeys(self.meals))}')
        if self.dates:
            parts.append(f'Dates: {", ".join(dict.fromkeys(self.dates))}')
        if self.cuisines:
            parts.append(f'Cuisines: {", ".join(dict.fromkeys(self.cuisines))}')
        if self.last_intent:
            parts.append(f'Last intent: {self.last_intent}')
        return '; '.join(parts) if parts else ''


# ─── Deduplication ──────────────────────────────────────────────────────────

def _msg_hash(msg: dict) -> str:
    """Deterministic hash of a message for dedup."""
    content = msg.get('content', '')
    role = msg.get('role', '')
    return hashlib.md5(f'{role}:{content}'.encode()).hexdigest()


def deduplicate(messages: list[dict]) -> list[dict]:
    """Remove exact duplicate consecutive messages."""
    if not messages:
        return []

    result = [messages[0]]
    prev_hash = _msg_hash(messages[0])

    for msg in messages[1:]:
        h = _msg_hash(msg)
        if h != prev_hash:
            result.append(msg)
            prev_hash = h

    return result


# ─── Entity extraction ─────────────────────────────────────────────────────

# Patterns for extracting entities from conversation
_RESTAURANT_PATTERNS = [
    r'(?:at|from|near|around)\s+([A-Z][\w\s&]+?)(?:\s+for|\s+on|\s+with|\s*,|\s*\.|$)',
    r'restaurant\s+([A-Z][\w\s&]+?)(?:\s+for|\s+on|\s+with|\s*,|\s*\.|$)',
]

_MEAL_PATTERNS = [
    r'(?:order|try|get|have|want)\s+([\w\s]+?)(?:\s+from|\s+at|\s*,|\s*\.|$)',
]

_DATE_PATTERNS = [
    r'(\d{4}-\d{2}-\d{2})',
    r'(today|tomorrow|tonight|this weekend|next week)',
    r'(monday|tuesday|wednesday|thursday|friday|saturday|sunday)',
]

_CUISINE_PATTERNS = [
    r'(nigerian|italian|japanese|chinese|indian|thai|mexican|french|korean|american|mediterranean|ethiopian|caribbean|vietnamese|greek|spanish|brazilian|lebanese|turkish|moroccan)',
]

_INTENT_KEYWORDS = {
    'recommend': ['recommend', 'suggest', 'surprise', 'craving', 'mood', 'hungry', 'want', 'something'],
    'reserve': ['reserve', 'book', 'table', 'reservation', 'seat', 'booking'],
    'search': ['find', 'search', 'show', 'look', 'where', 'near', 'nearby', 'open'],
    'info': ['tell', 'what', 'how', 'menu', 'price', 'rating', 'review', 'hours'],
}


def extract_entities(messages: list[dict]) -> ExtractedEntities:
    """Pull key entities and intent from full conversation history."""
    entities = ExtractedEntities()

    for msg in messages:
        content = msg.get('content', '')
        content_lower = content.lower()

        # Extract restaurants
        for pat in _RESTAURANT_PATTERNS:
            for match in re.finditer(pat, content, re.IGNORECASE):
                name = match.group(1).strip()
                if len(name) > 2 and name not in entities.restaurants:
                    entities.restaurants.append(name)

        # Extract meals
        for pat in _MEAL_PATTERNS:
            for match in re.finditer(pat, content, re.IGNORECASE):
                name = match.group(1).strip()
                if len(name) > 2 and name not in entities.meals:
                    entities.meals.append(name)

        # Extract dates
        for pat in _DATE_PATTERNS:
            for match in re.finditer(pat, content, re.IGNORECASE):
                date = match.group(1).strip()
                if date not in entities.dates:
                    entities.dates.append(date)

        # Extract cuisines
        for pat in _CUISINE_PATTERNS:
            for match in re.finditer(pat, content_lower):
                cuisine = match.group(1).strip()
                if cuisine not in entities.cuisines:
                    entities.cuisines.append(cuisine)

        # Detect intent from user messages
        if msg.get('role') == 'user':
            for intent, keywords in _INTENT_KEYWORDS.items():
                if any(kw in content_lower for kw in keywords):
                    entities.last_intent = intent

    # Keep only last 5 of each entity type
    entities.restaurants = entities.restaurants[-5:]
    entities.meals = entities.meals[-5:]
    entities.dates = entities.dates[-3:]
    entities.cuisines = entities.cuisines[-3:]

    return entities


# ─── Compression ────────────────────────────────────────────────────────────

def _summarise_turn(messages: list[dict]) -> str:
    """Create a brief summary of a group of messages."""
    if not messages:
        return ''

    parts = []
    for msg in messages:
        role = msg.get('role', 'unknown')
        content = msg.get('content', '')
        # Truncate long messages
        if len(content) > 100:
            content = content[:97] + '...'
        if role == 'user':
            parts.append(f'User asked about: {content}')
        elif role == 'assistant':
            parts.append(f'Assistant responded about: {content}')

    return ' | '.join(parts)


# ─── Main context builder ──────────────────────────────────────────────────

def build_context(
    messages: list[dict],
    budget: ContextBudget | None = None,
) -> list[dict]:
    """
    Process conversation history into an optimised message list.

    Strategy:
      1. Deduplicate consecutive identical messages
      2. Keep the most recent N turns in full
      3. Compress older turns into a summary
      4. Inject extracted entities as context
      5. Ensure the system prompt is always first
    """
    if budget is None:
        budget = ContextBudget()

    if not messages:
        return []

    # Step 1: Deduplicate
    messages = deduplicate(messages)

    # Step 2: Separate system message if present
    system_msg = None
    if messages[0].get('role') == 'system':
        system_msg = messages[0]
        messages = messages[1:]

    if not messages:
        return [system_msg] if system_msg else []

    # Step 3: Extract entities from full history (before trimming)
    entities = extract_entities(messages)

    # Step 4: Split into recent (keep full) and old (compress)
    max_full = budget.max_full_turns * 2  # user+assistant pairs
    if len(messages) <= max_full:
        recent = messages
        old = []
    else:
        old = messages[:-max_full]
        recent = messages[-max_full:]

    # Step 5: Build result
    result = []

    # System prompt first
    if system_msg:
        result.append(system_msg)

    # Compressed summary of old turns
    if old:
        summary = _summarise_turn(old)
        if summary:
            result.append({
                'role': 'system',
                'content': f'[Conversation context: {summary}]',
            })

    # Inject entity context
    entity_str = entities.to_context_string()
    if entity_str:
        result.append({
            'role': 'system',
            'content': f'[Active context: {entity_str}]',
        })

    # Recent full messages
    result.extend(recent)

    return result


def estimate_tokens(messages: list[dict]) -> int:
    """Rough token estimate for a message list."""
    total = 0
    for msg in messages:
        content = msg.get('content', '')
        # Rough: 1 token per 4 chars + overhead
        total += len(content) // 4 + 4
    return total
