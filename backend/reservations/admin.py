from django.contrib import admin
from .models import Reservation


@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display = ['user', 'restaurant', 'date', 'time', 'party_size', 'status', 'confirmation_code']
    list_filter = ['status', 'date', 'restaurant']
    search_fields = ['user__email', 'restaurant__name', 'confirmation_code']
    readonly_fields = ['confirmation_code', 'created_at', 'updated_at']
