from rest_framework import filters, generics
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from .models import Category, Meal, Restaurant
from .serializers import (
    CategorySerializer,
    MealSerializer,
    RestaurantListSerializer,
    RestaurantSerializer,
)


class RestaurantListView(generics.ListAPIView):
    serializer_class = RestaurantListSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'cuisine_label', 'category__name']
    ordering_fields = ['rating', 'name']
    ordering = ['-rating']

    def get_queryset(self):
        qs = Restaurant.objects.filter(is_active=True).select_related('category').prefetch_related('time_slots')
        category = self.request.query_params.get('category')
        if category:
            qs = qs.filter(category__name__icontains=category)
        return qs


class RestaurantDetailView(generics.RetrieveAPIView):
    serializer_class = RestaurantSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return Restaurant.objects.filter(is_active=True).select_related('category').prefetch_related(
            'time_slots', 'meals', 'meals__ingredients'
        )


class MealListView(generics.ListAPIView):
    serializer_class = MealSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description', 'tags', 'restaurant__name']
    ordering_fields = ['rating', 'price', 'name']
    ordering = ['-rating']

    def get_queryset(self):
        qs = Meal.objects.filter(is_available=True).select_related('restaurant').prefetch_related('ingredients')
        restaurant_slug = self.kwargs.get('restaurant_slug')
        if restaurant_slug:
            qs = qs.filter(restaurant__slug=restaurant_slug)
        tag = self.request.query_params.get('tag')
        if tag:
            qs = qs.filter(tags__icontains=tag)
        return qs


class MealDetailView(generics.RetrieveAPIView):
    serializer_class = MealSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return Meal.objects.filter(is_available=True).select_related('restaurant').prefetch_related('ingredients')


class CategoryListView(generics.ListAPIView):
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]
    queryset = Category.objects.all()


@api_view(['GET'])
@permission_classes([AllowAny])
def restaurant_availability(request, slug):
    """Return available time slots for a restaurant (used by AI agent)."""
    try:
        restaurant = Restaurant.objects.prefetch_related('time_slots').get(slug=slug, is_active=True)
    except Restaurant.DoesNotExist:
        return Response({'detail': 'Not found.'}, status=404)

    from reservations.models import Reservation
    date = request.query_params.get('date')
    time_slots = [ts.time for ts in restaurant.time_slots.all()]

    if date:
        # Filter out already-booked slots for this date
        booked_times = set(
            Reservation.objects.filter(
                restaurant=restaurant,
                date=date,
                status__in=['pending', 'confirmed'],
            ).values_list('time', flat=True)
        )
        time_slots = [ts for ts in time_slots if ts not in booked_times]

    return Response({
        'restaurant_id': str(restaurant.id),
        'restaurant_name': restaurant.name,
        'date': date,
        'available_slots': time_slots,
        'capacity': restaurant.capacity,
    })
