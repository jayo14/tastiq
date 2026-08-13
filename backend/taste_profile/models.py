import uuid
from django.conf import settings
from django.db import models


class TasteProfile(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='taste_profile',
    )
    summary = models.TextField(blank=True)
    match_score = models.PositiveSmallIntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'taste_profiles'

    def __str__(self):
        return f'{self.user.email} profile'


class FoodPreference(models.Model):
    KIND_FLAVOUR = 'flavour'
    KIND_DIETARY = 'dietary'
    KIND_ALLERGEN = 'allergen'
    KIND_BUDGET = 'budget'
    KIND_OCCASION = 'occasion'

    KIND_CHOICES = [
        (KIND_FLAVOUR, 'Flavour'),
        (KIND_DIETARY, 'Dietary'),
        (KIND_ALLERGEN, 'Allergen'),
        (KIND_BUDGET, 'Budget'),
        (KIND_OCCASION, 'Occasion'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    profile = models.ForeignKey(TasteProfile, on_delete=models.CASCADE, related_name='preferences')
    label = models.CharField(max_length=100)
    kind = models.CharField(max_length=20, choices=KIND_CHOICES)
    weight = models.FloatField(default=1.0)  # 0.0 – 1.0

    class Meta:
        db_table = 'food_preferences'

    def __str__(self):
        return f'{self.label} ({self.kind})'
