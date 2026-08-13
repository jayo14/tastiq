from django.urls import path
from . import views

urlpatterns = [
    path('', views.RestaurantListView.as_view(), name='restaurant-list'),
    path('<slug:slug>/', views.RestaurantDetailView.as_view(), name='restaurant-detail'),
    path('<slug:slug>/meals/', views.MealListView.as_view(), {'restaurant_slug': None}, name='restaurant-meals'),
    path('<slug:restaurant_slug>/meals/', views.MealListView.as_view(), name='restaurant-meals-filter'),
    path('<slug:slug>/availability/', views.restaurant_availability, name='restaurant-availability'),
    path('meals/', views.MealListView.as_view(), name='meal-list'),
    path('meals/<slug:slug>/', views.MealDetailView.as_view(), name='meal-detail'),
    path('categories/', views.CategoryListView.as_view(), name='category-list'),
]
