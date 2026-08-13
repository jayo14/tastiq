"""
Tastiq Agentic AI Service

Supports three providers controlled by settings.AI_PROVIDER:
  - 'mock'       → deterministic mock responses, no API key needed
  - 'anthropic'  → Claude claude-3-5-haiku via Anthropic API (tool-calling)
  - 'groq'       → llama-3.3-70b-versatile via Groq API (tool-calling)
  - 'nim'        → meta/llama-3.1-70b-instruct via NVIDIA NIM (tool-calling)

All providers return the same structure:
  List[FoodChatItem] where each item is one of:
    { type: 'text', id, role, content }
    { type: 'explanation', id, title, reasons }
    { type: 'recommendation', id, meal, reason }
    { type: 'reservation_card', id, reservation }   ← extra type for confirmed bookings
"""

from __future__ import annotations

import json
import logging
import uuid
from typing import Any

from django.conf import settings

from .tools import TOOL_DEFINITIONS, execute_tool

logger = logging.getLogger(__name__)


# ─── Response builders ──────────────────────────────────────────────────────

def _text_item(content: str, role: str = 'assistant') -> dict:
    return {'type': 'text', 'id': f'msg-{uuid.uuid4().hex[:8]}', 'role': role, 'content': content}


def _explanation_item(title: str, reasons: list[str]) -> dict:
    return {'type': 'explanation', 'id': f'why-{uuid.uuid4().hex[:8]}', 'title': title, 'reasons': reasons}


def _recommendation_item(meal_data: dict, reason: str, match: int = 92) -> dict:
    """
    Converts a meal serializer dict into a FoodCard-compatible dict
    that the AIRecommendationCard component can render.
    """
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


# ─── Mock provider ──────────────────────────────────────────────────────────

def _run_mock(prompt: str, user=None) -> list[dict]:
    """
    Lightweight mock: calls real tools but assembles the response without LLM.
    Great for development without API keys.
    """
    prompt_lower = prompt.lower()

    # Keyword sets for routing
    reservation_kws = ['reserve', 'book', 'table', 'booking', 'reservation', 'seat']
    restaurant_kws  = ['restaurant', 'place', 'where', 'nearby', 'near', 'open',
                       'nigerian', 'italian', 'japanese', 'healthy', 'burgers', 'dessert',
                       'lagos kitchen', 'casa nostra', 'kori', 'grill theory']
    rec_kws         = ['recommend', 'suggest', 'surprise', 'craving', 'mood', 'hungry',
                       'feeling', 'something', 'want', 'looking', 'spicy', 'smoky',
                       'creamy', 'light', 'bold', 'protein', 'umami']

    is_reservation  = any(kw in prompt_lower for kw in reservation_kws)
    is_restaurant   = any(kw in prompt_lower for kw in restaurant_kws)
    is_rec          = any(kw in prompt_lower for kw in rec_kws)

    items: list[dict] = []
        # Show restaurant + availability
        result = execute_tool('search_restaurants', {'query': prompt}, user=user)
        restaurants = result.get('restaurants', [])
        if restaurants:
            r = restaurants[0]
            slots = (r.get('time_slots') or [])[:3]
            items.append(_text_item(
                f"I can book a table at {r['name']} for you. "
                f"{'Available slots: ' + ', '.join(slots) + '.' if slots else 'Let me check availability.'}"
            ))
            items.append(_explanation_item(
                'WHY THIS FITS',
                [
                    f"Matches your taste profile",
                    f"Rated {r.get('rating', '—')} ⭐ by diners like you",
                    f"Capacity up to {r.get('capacity', '—')} guests",
                ]
            ))
        else:
            items.append(_text_item("I couldn't find a matching restaurant right now. Try a different name or cuisine."))

    elif restaurant_words & prompt_words:
        result = execute_tool('search_restaurants', {'query': prompt}, user=user)
        restaurants = result.get('restaurants', [])
        if restaurants:
            items.append(_text_item(
                f"I found {len(restaurants)} great option{'s' if len(restaurants) > 1 else ''}. "
                f"{restaurants[0]['name']} stands out for you."
            ))
            # Show meals from first restaurant too
            meal_result = execute_tool('search_meals', {'query': prompt}, user=user)
            meals = meal_result.get('meals', [])
            for meal in meals[:2]:
                items.append(_recommendation_item(
                    meal,
                    meal.get('description', 'A top pick at this restaurant.'),
                    match=meal.get('match', 88),
                ))
        else:
            items.append(_text_item("I couldn't find that restaurant. Try searching by cuisine, like 'Nigerian' or 'Japanese'."))

    elif recommendation_words & prompt_words or len(prompt.split()) <= 5:
        # Treat short/flavour queries as recommendation requests
        recs_result = execute_tool('get_recommendations', {'limit': 2}, user=user)
        recs = recs_result.get('recommendations', [])
        if recs:
            items.append(_text_item(
                "I found a bold, satisfying option that keeps the flavour high and the decision easy."
            ))
            items.append(_explanation_item(
                'WHY THIS FITS YOUR TASTE',
                recs[0].get('reasons', ['Great match for your profile'])
            ))
            for rec in recs[:2]:
                items.append(_recommendation_item(
                    rec['meal'],
                    rec['reasons'][0] if rec.get('reasons') else 'A great match for your taste.',
                    match=rec.get('score', 90),
                ))
        else:
            items.append(_text_item("Tell me more about what you're craving — a flavour, a cuisine, or a vibe!"))

    else:
        # General keyword meal search
        meals_result = execute_tool('search_meals', {'query': prompt}, user=user)
        meals = meals_result.get('meals', [])
        if meals:
            items.append(_text_item(f"Here's what I found for \"{prompt}\"."))
            for meal in meals[:3]:
                items.append(_recommendation_item(
                    meal,
                    meal.get('description', 'A great choice based on your search.'),
                    match=meal.get('match', 88),
                ))
        else:
            items.append(_text_item(
                "I couldn't find an exact match. Try a flavour like 'smoky' or a cuisine like 'Japanese'."
            ))

    return items


# ─── Anthropic (Claude) provider ────────────────────────────────────────────

def _run_anthropic(messages: list[dict], user=None) -> list[dict]:
    import anthropic as anthropic_sdk

    client = anthropic_sdk.Anthropic(api_key=settings.ANTHROPIC_API_KEY)
    system_prompt = _build_system_prompt(user)

    # Convert tools to Anthropic format
    tools = [
        {
            'name': t['name'],
            'description': t['description'],
            'input_schema': t['input_schema'],
        }
        for t in TOOL_DEFINITIONS
    ]

    response = client.messages.create(
        model='claude-haiku-4-5',
        max_tokens=1024,
        system=system_prompt,
        tools=tools,
        messages=messages,
    )

    items: list[dict] = []
    tool_calls_made = []

    for block in response.content:
        if block.type == 'text':
            items.append(_text_item(block.text))
        elif block.type == 'tool_use':
            tool_result = execute_tool(block.name, block.input, user=user)
            tool_calls_made.append({'tool': block.name, 'result': tool_result})
            items.extend(_tool_result_to_items(block.name, tool_result))

    # If agent wants to continue (tool_use stop reason), do one more round
    if response.stop_reason == 'tool_use' and tool_calls_made and not items:
        # Build tool results message and get final response
        tool_results_msg = {
            'role': 'user',
            'content': [
                {'type': 'tool_result', 'tool_use_id': r.get('id', ''), 'content': json.dumps(r['result'])}
                for r in tool_calls_made
            ],
        }
        follow_up = client.messages.create(
            model='claude-haiku-4-5',
            max_tokens=512,
            system=system_prompt,
            tools=tools,
            messages=messages + [{'role': 'assistant', 'content': response.content}] + [tool_results_msg],
        )
        for block in follow_up.content:
            if block.type == 'text':
                items.append(_text_item(block.text))

    return items or [_text_item("I'm working on that for you — ask me anything about meals or restaurants.")]


# ─── Groq provider ──────────────────────────────────────────────────────────

def _run_groq(messages: list[dict], user=None) -> list[dict]:
    from groq import Groq

    client = Groq(api_key=settings.GROQ_API_KEY)
    system_prompt = _build_system_prompt(user)

    groq_tools = [
        {
            'type': 'function',
            'function': {
                'name': t['name'],
                'description': t['description'],
                'parameters': t['input_schema'],
            },
        }
        for t in TOOL_DEFINITIONS
    ]

    groq_messages = [{'role': 'system', 'content': system_prompt}] + messages

    response = client.chat.completions.create(
        model='llama-3.3-70b-versatile',
        messages=groq_messages,
        tools=groq_tools,
        tool_choice='auto',
        max_tokens=1024,
    )

    choice = response.choices[0]
    items: list[dict] = []
    follow_up_messages = list(groq_messages)
    follow_up_messages.append({'role': 'assistant', 'content': choice.message.content or '', 'tool_calls': [tc.model_dump() for tc in (choice.message.tool_calls or [])]})

    if choice.message.tool_calls:
        for tc in choice.message.tool_calls:
            fn = tc.function
            try:
                tool_inputs = json.loads(fn.arguments)
            except Exception:
                tool_inputs = {}
            tool_result = execute_tool(fn.name, tool_inputs, user=user)
            follow_up_messages.append({
                'role': 'tool',
                'tool_call_id': tc.id,
                'content': json.dumps(tool_result),
            })
            items.extend(_tool_result_to_items(fn.name, tool_result))

        # Get final narrative from model
        if not any(i['type'] == 'text' for i in items):
            final = client.chat.completions.create(
                model='llama-3.3-70b-versatile',
                messages=follow_up_messages,
                max_tokens=512,
            )
            if final.choices[0].message.content:
                items.insert(0, _text_item(final.choices[0].message.content))
    else:
        if choice.message.content:
            items.append(_text_item(choice.message.content))

    return items or [_text_item("Let me find something great for you.")]


# ─── NVIDIA NIM provider ─────────────────────────────────────────────────────

def _run_nim(messages: list[dict], user=None) -> list[dict]:
    """
    NVIDIA NIM uses an OpenAI-compatible endpoint.
    Uses httpx to avoid an extra dependency.
    """
    import httpx

    system_prompt = _build_system_prompt(user)
    nim_messages = [{'role': 'system', 'content': system_prompt}] + messages

    nim_tools = [
        {
            'type': 'function',
            'function': {
                'name': t['name'],
                'description': t['description'],
                'parameters': t['input_schema'],
            },
        }
        for t in TOOL_DEFINITIONS
    ]

    headers = {
        'Authorization': f'Bearer {settings.NIM_API_KEY}',
        'Content-Type': 'application/json',
    }

    payload = {
        'model': 'meta/llama-3.1-70b-instruct',
        'messages': nim_messages,
        'tools': nim_tools,
        'tool_choice': 'auto',
        'max_tokens': 1024,
    }

    items: list[dict] = []

    with httpx.Client(timeout=30) as client:
        resp = client.post(
            'https://integrate.api.nvidia.com/v1/chat/completions',
            headers=headers,
            json=payload,
        )
        resp.raise_for_status()
        data = resp.json()

    choice = data['choices'][0]
    message = choice['message']

    follow_up_messages = list(nim_messages)
    follow_up_messages.append({'role': 'assistant', 'content': message.get('content', ''), 'tool_calls': message.get('tool_calls', [])})

    for tc in message.get('tool_calls', []):
        fn = tc['function']
        try:
            tool_inputs = json.loads(fn['arguments'])
        except Exception:
            tool_inputs = {}
        tool_result = execute_tool(fn['name'], tool_inputs, user=user)
        follow_up_messages.append({
            'role': 'tool',
            'tool_call_id': tc['id'],
            'content': json.dumps(tool_result),
        })
        items.extend(_tool_result_to_items(fn['name'], tool_result))

    if message.get('content'):
        items.insert(0, _text_item(message['content']))

    return items or [_text_item("Let me help you find something great.")]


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
            if recs:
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


# ─── System prompt builder ───────────────────────────────────────────────────

def _build_system_prompt(user=None) -> str:
    name = user.first_name if (user and user.is_authenticated) else 'there'
    return f"""You are Tastiq AI, a food and restaurant assistant. You help users find meals, 
discover restaurants, and make table reservations.

You ALWAYS respond using structured tool calls — never invent restaurant or meal data.
Always call a tool before answering a food or restaurant question.

User name: {name}

Response rules:
- Keep text messages short and confident (1-2 sentences max).
- After finding meals/restaurants, show them as cards (use the tools, the frontend renders the cards).
- For recommendations, always provide 2-3 options.
- For reservations, confirm the details clearly.
- Never say you cannot do something without first trying a tool call.
"""


# ─── Main entry point ────────────────────────────────────────────────────────

def run_agent(prompt: str, history: list[dict] | None = None, user=None) -> list[dict]:
    """
    Run the agent for a given user prompt and return a list of FoodChatItems.

    history: list of {'role': 'user'|'assistant', 'content': str} dicts
    """
    provider = getattr(settings, 'AI_PROVIDER', 'mock')
    messages = list(history or []) + [{'role': 'user', 'content': prompt}]

    try:
        if provider == 'anthropic':
            return _run_anthropic(messages, user=user)
        elif provider == 'groq':
            return _run_groq(messages, user=user)
        elif provider == 'nim':
            return _run_nim(messages, user=user)
        else:
            return _run_mock(prompt, user=user)
    except Exception as exc:
        logger.exception('Agent run failed: %s', exc)
        return [_text_item("Something went wrong. Please try again in a moment.")]
