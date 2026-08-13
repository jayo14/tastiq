from django.contrib.admin import ModelAdmin, register
from .models import Category, Ingredient, Meal, Restaurant, TimeSlot


@register(Category)
class CategoryAdmin(ModelAdmin):
    list_display = ['name']
    search_fields = ['name']


@register(Restaurant)
class RestaurantAdmin(ModelAdmin):
    list_display = ['name', 'cuisine_label', 'rating', 'is_active']
    list_filter = ['is_active', 'category']
    search_fields = ['name', 'cuisine_label']
    prepopulated_fields = {'slug': ('name',)}


@register(Meal)
class MealAdmin(ModelAdmin):
    list_display = ['name', 'restaurant', 'price', 'rating', 'is_available']
    list_filter = ['is_available', 'restaurant']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}


@register(TimeSlot)
class TimeSlotAdmin(ModelAdmin):
    list_display = ['restaurant', 'time', 'order']
    list_filter = ['restaurant']


@register(Ingredient)
class IngredientAdmin(ModelAdmin):
    list_display = ['name']
    search_fields = ['name']
