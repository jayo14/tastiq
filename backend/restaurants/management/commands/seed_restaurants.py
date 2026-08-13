"""
Usage: python manage.py seed_restaurants

Populates the database with the same restaurants and meals that the mobile
app's lib/food-data.ts already shows, so UI and API are in sync.
"""

from django.core.management.base import BaseCommand
from restaurants.models import Category, Ingredient, Meal, Restaurant, TimeSlot


SEED_DATA = {
    'categories': [
        {'name': 'Nigerian', 'image_url': ''},
        {'name': 'Italian',  'image_url': ''},
        {'name': 'Japanese', 'image_url': ''},
        {'name': 'Healthy',  'image_url': ''},
        {'name': 'Burgers',  'image_url': ''},
        {'name': 'Dessert',  'image_url': ''},
    ],
    'restaurants': [
        {
            'slug': 'lagos-kitchen',
            'name': 'Lagos Kitchen',
            'category': 'Nigerian',
            'cuisine_label': 'Nigerian comfort food',
            'image_url': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',
            'rating': 4.8,
            'address_line1': '14 Adeola Odeku Street',
            'city': 'Lagos',
            'latitude': 6.4281,
            'longitude': 3.4219,
            'price_range': '₦₦',
            'delivery_min': 20,
            'delivery_max': 35,
            'capacity': 8,
            'time_slots': ['12:00', '13:00', '14:00', '18:00', '19:00', '20:00', '21:00'],
            'meals': [
                {
                    'slug': 'smoky-jollof',
                    'name': 'Smoky party jollof',
                    'description': 'Firewood-smoked jollof rice, grilled chicken and sweet plantain.',
                    'image_url': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',
                    'price': 4500,
                    'rating': 4.8,
                    'tags': ['Smoky', 'Spicy'],
                    'ingredients': ['Jollof rice', 'Grilled chicken', 'Plantain', 'Tomatoes', 'Scotch bonnet'],
                },
                {
                    'slug': 'egusi-soup',
                    'name': 'Egusi soup & pounded yam',
                    'description': 'Rich melon-seed stew with assorted meats, served with smooth pounded yam.',
                    'image_url': 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=85',
                    'price': 5500,
                    'rating': 4.7,
                    'tags': ['Rich', 'Hearty', 'Local'],
                    'ingredients': ['Melon seeds', 'Pounded yam', 'Assorted meat', 'Palm oil', 'Leaf vegetables'],
                },
            ],
        },
        {
            'slug': 'casa-nostra',
            'name': 'Casa Nostra',
            'category': 'Italian',
            'cuisine_label': 'Modern Italian',
            'image_url': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85',
            'rating': 4.9,
            'address_line1': '3 Kofo Abayomi Street',
            'city': 'Lagos',
            'latitude': 6.4259,
            'longitude': 3.4106,
            'price_range': '₦₦₦',
            'delivery_min': 25,
            'delivery_max': 45,
            'capacity': 6,
            'time_slots': ['12:30', '13:30', '19:00', '19:30', '20:00', '21:00'],
            'meals': [
                {
                    'slug': 'truffle-tagliatelle',
                    'name': 'Truffle tagliatelle',
                    'description': 'Silky handmade pasta with roasted mushrooms and black truffle.',
                    'image_url': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85',
                    'price': 9800,
                    'rating': 4.9,
                    'tags': ['Creamy', 'Vegetarian', 'Truffle'],
                    'ingredients': ['Tagliatelle', 'Black truffle', 'Mushrooms', 'Parmesan', 'Butter'],
                },
                {
                    'slug': 'margherita-pizza',
                    'name': 'Margherita pizza',
                    'description': 'Wood-fired dough, San Marzano tomatoes, fresh mozzarella, basil.',
                    'image_url': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85',
                    'price': 7500,
                    'rating': 4.8,
                    'tags': ['Classic', 'Vegetarian'],
                    'ingredients': ['Pizza dough', 'San Marzano tomatoes', 'Mozzarella', 'Basil'],
                },
            ],
        },
        {
            'slug': 'kori',
            'name': 'Kōri',
            'category': 'Japanese',
            'cuisine_label': 'Japanese kitchen',
            'image_url': 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85',
            'rating': 4.9,
            'address_line1': '7 Bishop Aboyade Cole Street',
            'city': 'Lagos',
            'latitude': 6.4293,
            'longitude': 3.4178,
            'price_range': '₦₦₦',
            'delivery_min': 30,
            'delivery_max': 50,
            'capacity': 4,
            'time_slots': ['12:00', '13:00', '18:30', '19:30', '20:30'],
            'meals': [
                {
                    'slug': 'miso-glazed-salmon',
                    'name': 'Miso glazed salmon',
                    'description': 'Charred miso salmon, sesame greens and fragrant steamed rice.',
                    'image_url': 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85',
                    'price': 8500,
                    'rating': 4.9,
                    'tags': ['Umami', 'Light', 'Healthy'],
                    'ingredients': ['Salmon', 'White miso', 'Steamed rice', 'Sesame', 'Green vegetables'],
                },
                {
                    'slug': 'chicken-ramen',
                    'name': 'Chicken shoyu ramen',
                    'description': 'Rich soy broth, slow-cooked chicken, soft-boiled egg, noodles.',
                    'image_url': 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85',
                    'price': 7200,
                    'rating': 4.8,
                    'tags': ['Umami', 'Warming', 'Noodles'],
                    'ingredients': ['Ramen noodles', 'Chicken', 'Soy broth', 'Soft egg', 'Nori', 'Spring onion'],
                },
            ],
        },
        {
            'slug': 'grill-theory',
            'name': 'Grill Theory',
            'category': 'Nigerian',
            'cuisine_label': 'Modern Nigerian grill',
            'image_url': 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
            'rating': 4.7,
            'address_line1': '21 Akin Adesola Street',
            'city': 'Lagos',
            'latitude': 6.4324,
            'longitude': 3.4153,
            'price_range': '₦₦',
            'delivery_min': 20,
            'delivery_max': 40,
            'capacity': 6,
            'time_slots': ['12:00', '13:00', '14:00', '18:00', '19:00', '20:00'],
            'meals': [
                {
                    'slug': 'suya-power-bowl',
                    'name': 'Suya power bowl',
                    'description': 'Tender suya beef, greens, coconut rice and peanut chilli.',
                    'image_url': 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
                    'price': 5800,
                    'rating': 4.7,
                    'tags': ['High protein', 'Bold', 'Spicy'],
                    'ingredients': ['Suya beef', 'Coconut rice', 'Mixed greens', 'Peanut chilli sauce', 'Onions'],
                },
            ],
        },
    ],
}


class Command(BaseCommand):
    help = 'Seed the database with starter restaurant and meal data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding categories...')
        category_map = {}
        for cat in SEED_DATA['categories']:
            obj, _ = Category.objects.get_or_create(name=cat['name'], defaults=cat)
            category_map[cat['name']] = obj

        self.stdout.write('Seeding restaurants, time slots and meals...')
        for r_data in SEED_DATA['restaurants']:
            time_slots = r_data.pop('time_slots', [])
            meals_data = r_data.pop('meals', [])
            cat_name = r_data.pop('category')

            restaurant, _ = Restaurant.objects.update_or_create(
                slug=r_data['slug'],
                defaults={**r_data, 'category': category_map.get(cat_name)},
            )

            # Replace time slots
            TimeSlot.objects.filter(restaurant=restaurant).delete()
            for i, t in enumerate(time_slots):
                TimeSlot.objects.create(restaurant=restaurant, time=t, order=i)

            # Create meals
            for m_data in meals_data:
                ingredient_names = m_data.pop('ingredients', [])
                meal, _ = Meal.objects.update_or_create(
                    slug=m_data['slug'],
                    defaults={**m_data, 'restaurant': restaurant},
                )
                ingredient_objs = []
                for ing_name in ingredient_names:
                    ing, _ = Ingredient.objects.get_or_create(name=ing_name)
                    ingredient_objs.append(ing)
                meal.ingredients.set(ingredient_objs)

        self.stdout.write(self.style.SUCCESS('✅ Database seeded successfully.'))
