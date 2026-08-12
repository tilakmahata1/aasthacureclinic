from django.urls import path
from .views import ContactMessageCreateView, AppointmentCreateView

urlpatterns = [
    path('contact/', ContactMessageCreateView.as_view(), name='contact-create'),
    path('appointments/', AppointmentCreateView.as_view(), name='appointment-create'),
]
