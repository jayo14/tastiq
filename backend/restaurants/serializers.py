from rest_framework import serializers
from .models import Category, Ingredient, Meal, Restaurant, TimeSlot


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'image_url']


class IngredientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ingredient
        fields = ['id', 'name', 'allergens']


class TimeSlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = TimeSlot
        fields = ['time']


class MealSerializer(serializers.ModelSerializer):
    ingredients = IngredientSerializer(many=True, read_only=True)
    restaurant_id = serializers.UUIDField(source='restaurant.id', read_only=True)
    restaurant_name = serializers.CharField(source='restaurant.name', read_only=True)
    price_display = serializers.ReadOnlyField()
    # FoodCard-compatible fields for the mobile app
    image = serializers.URLField(source='image_url', read_only=True)
    match = serializers.SerializerMethodField()

    class Meta:
        model = Meal
        fields = [
            'id', 'slug', 'restaurant_id', 'restaurant_name', 'name',
            'description', 'image_url', 'image', 'price', 'price_display',
            'currency', 'rating', 'tags', 'ingredients', 'is_available',
            'match', 'created_at',
        ]

    def get_match(self, obj):
        """Return a static match score; will be computed from taste profile in production."""
        return 90


class RestaurantSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    time_slots = serializers.SerializerMethodField()
    meals = MealSerializer(many=True, read_only=True)
    # Mobile-app compatible fields
    image = serializers.URLField(source='image_url', read_only=True)
    open_status = serializers.SerializerMethodField()
    distance = serializers.SerializerMethodField()

    class Meta:
        model = Restaurant
        fields = [
            'id', 'slug', 'name', 'category', 'cuisine_label',
            'image_url', 'image', 'rating', 'price_range',
            'address_line1', 'city', 'latitude', 'longitude',
            'delivery_min', 'delivery_max', 'capacity',
            'time_slots', 'open_status', 'distance',
            'meals', 'is_active', 'created_at',
        ]

    def get_time_slots(self, obj):
        return [ts.time for ts in obj.time_slots.all()]

    def get_open_status(self, obj):
        return 'Open now'

    def get_distance(self, obj):
        return '–'


class RestaurantListSerializer(RestaurantSerializer):
    """Lighter serializer for list views — no nested meals."""
    class Meta(RestaurantSerializer.Meta):
        fields = [
            'id', 'slug', 'name', 'category', 'cuisine_label',
            'image_url', 'image', 'rating', 'price_range',
            'address_line1', 'city',
            'time_slots', 'open_status', 'distance', 'capacity',
            'is_active',
        ]
