from django.contrib import admin
from .models import FoodPreference, TasteProfile


class FoodPreferenceInline(admin.TabularInline):
    model = FoodPreference
    extra = 0


@admin.register(TasteProfile)
class TasteProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'match_score', 'updated_at']
    inlines = [FoodPreferenceInline]
