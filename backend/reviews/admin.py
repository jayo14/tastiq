from django.contrib import admin
from .models import Review


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['user', 'restaurant', 'overall_rating', 'created_at']
    list_filter = ['overall_rating', 'restaurant']
    search_fields = ['user__email', 'restaurant__name']
