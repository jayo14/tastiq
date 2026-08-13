from rest_framework import serializers
from restaurants.serializers import RestaurantListSerializer
from .models import Reservation


class ReservationSerializer(serializers.ModelSerializer):
    restaurant = RestaurantListSerializer(read_only=True)
    restaurant_id = serializers.UUIDField(write_only=True)

    class Meta:
        model = Reservation
        fields = [
            'id', 'restaurant', 'restaurant_id',
            'date', 'time', 'party_size', 'special_requests',
            'status', 'confirmation_code', 'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'status', 'confirmation_code', 'created_at', 'updated_at']

    def validate(self, data):
        from restaurants.models import Restaurant
        restaurant_id = data.get('restaurant_id')
        try:
            restaurant = Restaurant.objects.get(id=restaurant_id, is_active=True)
        except Restaurant.DoesNotExist:
            raise serializers.ValidationError({'restaurant_id': 'Restaurant not found.'})

        # Validate time slot exists for this restaurant
        time = data.get('time')
        if time and not restaurant.time_slots.filter(time=time).exists():
            raise serializers.ValidationError({'time': 'This time slot is not available.'})

        # Validate party size
        if data.get('party_size', 1) > restaurant.capacity:
            raise serializers.ValidationError(
                {'party_size': f'Maximum party size for this restaurant is {restaurant.capacity}.'}
            )

        data['restaurant'] = restaurant
        return data

    def create(self, validated_data):
        validated_data.pop('restaurant_id', None)
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class CreateReservationSerializer(ReservationSerializer):
    """Used by the AI agent to create reservations programmatically."""
    class Meta(ReservationSerializer.Meta):
        pass
