from django.urls import path
from . import views

urlpatterns = [
    path('chat/', views.chat, name='ai-chat'),
    path('recommendations/', views.recommendations, name='ai-recommendations'),
]
