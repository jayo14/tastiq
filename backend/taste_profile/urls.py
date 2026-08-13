from django.urls import path
from . import views

urlpatterns = [
    path('', views.get_taste_profile, name='taste-profile'),
    path('update/', views.update_taste_profile, name='taste-profile-update'),
    path('onboarding/', views.onboarding, name='taste-profile-onboarding'),
    path('preferences/', views.add_preference, name='preference-add'),
    path('preferences/<uuid:pk>/', views.remove_preference, name='preference-remove'),
]
