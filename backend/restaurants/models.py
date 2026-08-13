import uuid
from django.db import models


class Category(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100, unique=True)
    image_url = models.URLField(blank=True)

    class Meta:
        db_table = 'categories'
        verbose_name_plural = 'categories'
        ordering = ['name']

    def __str__(self):
        return self.name


class Restaurant(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=200)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='restaurants')
    cuisine_label = models.CharField(max_length=100, blank=True)  # e.g. "Nigerian comfort food"
    image_url = models.URLField(blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0.0)
    address_line1 = models.CharField(max_length=255, blank=True)
    city = models.CharField(max_length=100, blank=True)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    price_range = models.CharField(max_length=10, default='₦₦')  # ₦ | ₦₦ | ₦₦₦
    delivery_min = models.PositiveIntegerField(default=20)
    delivery_max = models.PositiveIntegerField(default=40)
    capacity = models.PositiveIntegerField(default=8)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'restaurants'
        ordering = ['-rating']

    def __str__(self):
        return self.name


class TimeSlot(models.Model):
    """Available booking time slots for a restaurant (e.g. "12:00", "19:30")."""
    restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE, related_name='time_slots')
    time = models.CharField(max_length=5)  # "HH:MM"
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        db_table = 'time_slots'
        ordering = ['order', 'time']
        unique_together = ['restaurant', 'time']

    def __str__(self):
        return f'{self.restaurant.name} @ {self.time}'


class Ingredient(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100, unique=True)
    allergens = models.JSONField(default=list, blank=True)

    class Meta:
        db_table = 'ingredients'

    def __str__(self):
        return self.name


class Meal(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    slug = models.SlugField(unique=True)
    restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE, related_name='meals')
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image_url = models.URLField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=10, default='NGN')
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=0.0)
    tags = models.JSONField(default=list, blank=True)  # ["Smoky", "Spicy"]
    ingredients = models.ManyToManyField(Ingredient, blank=True)
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'meals'
        ordering = ['-rating']

    def __str__(self):
        return f'{self.name} ({self.restaurant.name})'

    @property
    def price_display(self):
        return f'₦{int(self.price):,}'
