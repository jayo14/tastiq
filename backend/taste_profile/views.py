from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import FoodPreference, TasteProfile
from .serializers import FoodPreferenceSerializer, OnboardingSerializer, TasteProfileSerializer


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_taste_profile(request):
    profile, _ = TasteProfile.objects.prefetch_related('preferences').get_or_create(user=request.user)
    return Response(TasteProfileSerializer(profile).data)


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def update_taste_profile(request):
    profile, _ = TasteProfile.objects.get_or_create(user=request.user)
    serializer = TasteProfileSerializer(profile, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(TasteProfileSerializer(profile).data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def onboarding(request):
    """Set initial preferences from the taste-setup screen."""
    serializer = OnboardingSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    profile = serializer.save_for_user(request.user)
    return Response(TasteProfileSerializer(profile).data, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_preference(request):
    profile, _ = TasteProfile.objects.get_or_create(user=request.user)
    serializer = FoodPreferenceSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save(profile=profile)
    return Response(TasteProfileSerializer(profile).data, status=status.HTTP_201_CREATED)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_preference(request, pk):
    try:
        pref = FoodPreference.objects.get(pk=pk, profile__user=request.user)
    except FoodPreference.DoesNotExist:
        return Response({'detail': 'Not found.'}, status=404)
    pref.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
