from django.urls import path
from . import views

urlpatterns = [
    path('', views.smart_form, name='home'),
     path('analyze/', views.analyze_form, name='analyze'),
]