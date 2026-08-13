"""
Tool implementations for the Tastiq AI agent.

Each tool is a plain Python function that operates on the database and
returns a dict. The agent calls them by name and passes the result back
to the LLM (or, in mock mode, directly assembles the response).
"""

from __future__ import annotations

import logging
from typing import Any

logger = logging.getLogger(__name__)

# ─── Tool definitions (for passing to LLM) ────────────────────────────────

TOOL_DEFINITIONS = [
    {
        'name': 'search_restaurants',
        'description': (
            'Search for restaurants that match a query (cuisine, mood, name, etc.). '
            'Returns a list of restaurant cards.'
        ),
        'input_schema': {
            'type': 'object',
            'properties': {
                'query': {'type': 'string', 'description': 'Search query, e.g. "smoky Nigerian food"'},
                'city': {'type': 'string', 'description': 'Optional city filter'},
                'cuisine': {'type': 'string', 'description': 'Optional cuisine type filter'},
            },
            'required': ['query'],
        },
    },
    {
        'name': 'search_meals',
        'description': (
            'Search for meals by name, mood, dietary tags, or ingredient. '
            'Returns a list of meal/food cards.'
        ),
        'input_schema': {
            'type': 'object',
            'properties': {
                'query': {'type': 'string', 'description': 'Meal search query, e.g. "high protein spicy"'},
                'tag': {'type': 'string', 'description': 'Optional tag filter, e.g. "Smoky"'},
                'restaurant_slug': {'type': 'string', 'description': 'Optional restaurant slug to scope search'},
            },
            'required': ['query'],
        },
    },
    {
        'name': 'get_restaurant_availability',
        'description': 'Get available booking time slots for a restaurant on a specific date.',
        'input_schema': {
            'type': 'object',
            'properties': {
                'restaurant_slug': {'type': 'string'},
                'date': {'type': 'string', 'description': 'ISO date, e.g. 2026-08-14'},
            },
            'required': ['restaurant_slug'],
        },
    },
    {
        'name': 'create_reservation',
        'description': (
            'Create a table reservation at a restaurant on behalf of the user. '
            'Requires restaurant_slug, date (YYYY-MM-DD), time (HH:MM), and party_size.'
        ),
        'input_schema': {
            'type': 'object',
            'properties': {
                'restaurant_slug': {'type': 'string'},
                'date': {'type': 'string', 'description': 'ISO date, e.g. 2026-08-14'},
                'time': {'type': 'string', 'description': 'Time slot, e.g. 19:00'},
                'party_size': {'type': 'integer', 'description': 'Number of guests', 'minimum': 1},
                'special_requests': {'type': 'string'},
            },
            'required': ['restaurant_slug', 'date', 'time', 'party_size'],
        },
    },
    {
        'name': 'get_taste_profile',
        'description': "Retrieve the current user's taste profile including preferences and flavour signals.",
        'input_schema': {'type': 'object', 'properties': {}, 'required': []},
    },
    {
        'name': 'get_recommendations',
        'description': (
            'Get personalised meal recommendations based on taste profile. '
            'Returns meal cards with match scores and reasons.'
        ),
        'input_schema': {
            'type': 'object',
            'properties': {
                'limit': {'type': 'integer', 'description': 'Max recommendations', 'default': 3},
            },
            'required': [],
        },
    },
]


# ─── Tool executor ──────────────────────────────────────────────────────────

def execute_tool(name: str, inputs: dict[str, Any], user=None) -> dict[str, Any]:
    """Dispatch a tool call and return the result dict."""
    dispatch = {
        'search_restaurants': _search_restaurants,
        'search_meals': _search_meals,
        'get_restaurant_availability': _get_restaurant_availability,
        'create_reservation': _create_reservation,
        'get_taste_profile': _get_taste_profile,
        'get_recommendations': _get_recommendations,
    }
    fn = dispatch.get(name)
    if not fn:
        return {'error': f'Unknown tool: {name}'}
    try:
        return fn(inputs, user=user)
    except Exception as exc:
        logger.exception('Tool %s raised: %s', name, exc)
        return {'error': str(exc)}


# ─── Individual tool implementations ────────────────────────────────────────

def _search_restaurants(inputs: dict, user=None) -> dict:
    from restaurants.models import Restaurant
    from restaurants.serializers import RestaurantListSerializer
    from django.db.models import Q

    query = inputs.get('query', '')
    qs = Restaurant.objects.filter(is_active=True).select_related('category').prefetch_related('time_slots')

    if query:
        qs = qs.filter(
            Q(name__icontains=query) |
            Q(cuisine_label__icontains=query) |
            Q(category__name__icontains=query)
        )
    if city := inputs.get('city'):
        qs = qs.filter(city__icontains=city)
    if cuisine := inputs.get('cuisine'):
        qs = qs.filter(cuisine_label__icontains=cuisine)

    results = list(qs[:6])
    return {'restaurants': RestaurantListSerializer(results, many=True).data}


def _search_meals(inputs: dict, user=None) -> dict:
    from restaurants.models import Meal
    from restaurants.serializers import MealSerializer
    from django.db.models import Q

    query = inputs.get('query', '')
    qs = Meal.objects.filter(is_available=True).select_related('restaurant').prefetch_related('ingredients')

    if query:
        qs = qs.filter(
            Q(name__icontains=query) |
            Q(description__icontains=query) |
            Q(tags__icontains=query) |
            Q(restaurant__name__icontains=query)
        )
    if tag := inputs.get('tag'):
        qs = qs.filter(tags__icontains=tag)
    if slug := inputs.get('restaurant_slug'):
        qs = qs.filter(restaurant__slug=slug)

    results = list(qs[:6])
    return {'meals': MealSerializer(results, many=True).data}


def _get_restaurant_availability(inputs: dict, user=None) -> dict:
    from restaurants.models import Restaurant
    from reservations.models import Reservation

    slug = inputs.get('restaurant_slug', '')
    date = inputs.get('date')

    try:
        restaurant = Restaurant.objects.prefetch_related('time_slots').get(slug=slug, is_active=True)
    except Restaurant.DoesNotExist:
        return {'error': f'Restaurant "{slug}" not found.'}

    all_slots = [ts.time for ts in restaurant.time_slots.all()]
    booked: set[str] = set()
    if date:
        booked = set(
            Reservation.objects.filter(
                restaurant=restaurant,
                date=date,
                status__in=['pending', 'confirmed'],
            ).values_list('time', flat=True)
        )

    return {
        'restaurant_id': str(restaurant.id),
        'restaurant_name': restaurant.name,
        'date': date,
        'available_slots': [s for s in all_slots if s not in booked],
        'capacity': restaurant.capacity,
    }


def _create_reservation(inputs: dict, user=None) -> dict:
    if not user or not user.is_authenticated:
        return {'error': 'User must be authenticated to make a reservation.'}

    from restaurants.models import Restaurant
    from reservations.models import Reservation
    from reservations.serializers import ReservationSerializer

    slug = inputs.get('restaurant_slug', '')
    try:
        restaurant = Restaurant.objects.get(slug=slug, is_active=True)
    except Restaurant.DoesNotExist:
        return {'error': f'Restaurant "{slug}" not found.'}

    reservation = Reservation.objects.create(
        user=user,
        restaurant=restaurant,
        date=inputs['date'],
        time=inputs['time'],
        party_size=inputs.get('party_size', 2),
        special_requests=inputs.get('special_requests', ''),
        status=Reservation.STATUS_CONFIRMED,
    )

    return {
        'reservation': ReservationSerializer(reservation).data,
        'message': (
            f'Table confirmed at {restaurant.name} for {inputs["party_size"]} '
            f'on {inputs["date"]} at {inputs["time"]}. '
            f'Confirmation: {reservation.confirmation_code}'
        ),
    }


def _get_taste_profile(inputs: dict, user=None) -> dict:
    if not user or not user.is_authenticated:
        return {'summary': 'No taste profile available.', 'preferences': []}

    from taste_profile.models import TasteProfile
    from taste_profile.serializers import TasteProfileSerializer

    profile, _ = TasteProfile.objects.prefetch_related('preferences').get_or_create(user=user)
    return {'profile': TasteProfileSerializer(profile).data}


def _get_recommendations(inputs: dict, user=None) -> dict:
    """
    Personalised recommendations via tag-overlap scoring.
    In production, replace with vector similarity.
    """
    from restaurants.models import Meal
    from restaurants.serializers import MealSerializer

    limit = min(int(inputs.get('limit', 3)), 6)
    qs = Meal.objects.filter(is_available=True).select_related('restaurant').prefetch_related('ingredients')

    preferred_tags: list[str] = []
    if user and user.is_authenticated:
        try:
            from taste_profile.models import TasteProfile
            profile = TasteProfile.objects.prefetch_related('preferences').get(user=user)
            preferred_tags = [p.label for p in profile.preferences.filter(kind='flavour')]
        except Exception:
            pass

    meals = list(qs[:20])

    def score(meal):
        tags = [t.lower() for t in (meal.tags or [])]
        match = sum(1 for t in preferred_tags if t.lower() in tags)
        return match * 10 + float(meal.rating)

    meals.sort(key=score, reverse=True)
    top = meals[:limit]

    recommendations = []
    for i, meal in enumerate(top):
        reasons = _build_reasons(meal, preferred_tags, i)
        match_score = min(99, 84 + (8 if reasons and 'Matches' in reasons[0] else 2) + (3 - i) * 2)
        recommendations.append({
            'id': str(meal.id),
            'meal': MealSerializer(meal).data,
            'score': match_score,
            'reasons': reasons,
        })

    return {'recommendations': recommendations}


def _build_reasons(meal, preferred_tags: list[str], rank: int) -> list[str]:
    reasons = []
    matching = [t for t in preferred_tags if t.lower() in [x.lower() for x in (meal.tags or [])]]
    if matching:
        reasons.append(f'Matches your love of {", ".join(matching[:2])} dishes')
    reasons.append('Highly rated by diners with similar tastes')
    if rank == 0:
        reasons.append('Top pick based on your flavour profile')
    return reasons[:3]
