from rest_framework import serializers
from .models import FoodPreference, TasteProfile


class FoodPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = FoodPreference
        fields = ['id', 'label', 'kind', 'weight']


class TasteProfileSerializer(serializers.ModelSerializer):
    preferences = FoodPreferenceSerializer(many=True, read_only=True)
    user_id = serializers.UUIDField(source='user.id', read_only=True)

    class Meta:
        model = TasteProfile
        fields = ['id', 'user_id', 'summary', 'match_score', 'preferences', 'updated_at']
        read_only_fields = ['id', 'user_id', 'updated_at']


class OnboardingSerializer(serializers.Serializer):
    """Accept a flat list of preference labels from the onboarding screen."""
    flavours = serializers.ListField(
        child=serializers.CharField(max_length=100), required=False, default=list
    )
    dietary = serializers.ListField(
        child=serializers.CharField(max_length=100), required=False, default=list
    )
    budget = serializers.CharField(max_length=100, required=False, default='')

    def save_for_user(self, user):
        profile, _ = TasteProfile.objects.get_or_create(user=user)
        profile.preferences.all().delete()

        prefs = []
        for label in self.validated_data.get('flavours', []):
            prefs.append(FoodPreference(profile=profile, label=label, kind='flavour', weight=1.0))
        for label in self.validated_data.get('dietary', []):
            prefs.append(FoodPreference(profile=profile, label=label, kind='dietary', weight=1.0))
        if budget := self.validated_data.get('budget'):
            prefs.append(FoodPreference(profile=profile, label=budget, kind='budget', weight=1.0))

        FoodPreference.objects.bulk_create(prefs)
        profile.match_score = min(100, len(prefs) * 12)
        profile.summary = _build_summary(self.validated_data)
        profile.save()
        return profile


def _build_summary(data):
    flavours = data.get('flavours', [])
    dietary = data.get('dietary', [])
    if flavours:
        flavour_str = ', '.join(flavours[:3])
        return f'Enjoys {flavour_str} flavours.' + (' ' + ', '.join(dietary) + '.' if dietary else '')
    return 'A curious eater exploring great food.'
