import uuid
from django.conf import settings
from django.db import models


class Review(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reviews')
    reservation = models.OneToOneField(
        'reservations.Reservation',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='review',
    )
    meal = models.ForeignKey(
        'restaurants.Meal',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='reviews',
    )
    restaurant = models.ForeignKey(
        'restaurants.Restaurant',
        on_delete=models.CASCADE,
        related_name='reviews',
    )
    meal_rating = models.PositiveSmallIntegerField()        # 1–5
    restaurant_rating = models.PositiveSmallIntegerField()  # 1–5
    overall_rating = models.PositiveSmallIntegerField()     # 1–5
    feedback = models.JSONField(default=list, blank=True)   # ["Great service", ...]
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'reviews'
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.user.email} → {self.restaurant.name} ({self.overall_rating}★)'
