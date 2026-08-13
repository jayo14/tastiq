from django.urls import path
from . import views

urlpatterns = [
    path('', views.ReservationListCreateView.as_view(), name='reservation-list-create'),
    path('<uuid:pk>/', views.ReservationDetailView.as_view(), name='reservation-detail'),
    path('<uuid:pk>/cancel/', views.cancel_reservation, name='reservation-cancel'),
]
