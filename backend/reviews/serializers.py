from rest_framework import serializers
from .models import Review


class ReviewSerializer(serializers.ModelSerializer):
    restaurant_name = serializers.CharField(source='restaurant.name', read_only=True)
    meal_name = serializers.CharField(source='meal.name', read_only=True, default=None)

    class Meta:
        model = Review
        fields = [
            'id', 'restaurant', 'restaurant_name', 'meal', 'meal_name', 'reservation',
            'meal_rating', 'restaurant_rating', 'overall_rating',
            'feedback', 'comment', 'created_at',
        ]
        read_only_fields = ['id', 'created_at']

    def validate_meal_rating(self, v):
        if not 1 <= v <= 5:
            raise serializers.ValidationError('Rating must be between 1 and 5.')
        return v

    validate_restaurant_rating = validate_meal_rating
    validate_overall_rating = validate_meal_rating

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)
