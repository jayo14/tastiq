from django.urls import path
from . import views

urlpatterns = [
    path('', views.ReviewListCreateView.as_view(), name='review-list-create'),
    path('<uuid:pk>/', views.ReviewDetailView.as_view(), name='review-detail'),
]
