from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Reservation
from .serializers import ReservationSerializer


class ReservationListCreateView(generics.ListCreateAPIView):
    serializer_class = ReservationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Reservation.objects
            .filter(user=self.request.user)
            .select_related('restaurant', 'restaurant__category')
            .prefetch_related('restaurant__time_slots')
            .order_by('-date', '-time')
        )

    def perform_create(self, serializer):
        # Automatically confirm the reservation (simple v1 — no human review)
        serializer.save(status=Reservation.STATUS_CONFIRMED)


class ReservationDetailView(generics.RetrieveDestroyAPIView):
    serializer_class = ReservationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Reservation.objects.filter(user=self.request.user).select_related(
            'restaurant', 'restaurant__category'
        ).prefetch_related('restaurant__time_slots')

    def destroy(self, request, *args, **kwargs):
        reservation = self.get_object()
        if reservation.status == Reservation.STATUS_CONFIRMED:
            reservation.status = Reservation.STATUS_CANCELLED
            reservation.save()
            return Response(ReservationSerializer(reservation).data)
        elif reservation.status == Reservation.STATUS_CANCELLED:
            return Response({'detail': 'Reservation is already cancelled.'}, status=status.HTTP_400_BAD_REQUEST)
        return Response({'detail': 'Cannot cancel this reservation.'}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def cancel_reservation(request, pk):
    try:
        reservation = Reservation.objects.get(pk=pk, user=request.user)
    except Reservation.DoesNotExist:
        return Response({'detail': 'Not found.'}, status=404)

    if reservation.status not in (Reservation.STATUS_PENDING, Reservation.STATUS_CONFIRMED):
        return Response({'detail': 'Cannot cancel this reservation.'}, status=400)

    reservation.status = Reservation.STATUS_CANCELLED
    reservation.save()
    return Response(ReservationSerializer(reservation).data)
