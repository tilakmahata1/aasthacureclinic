import logging
from django.conf import settings
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from rest_framework import generics, status
from rest_framework.response import Response

from .models import ContactMessage, Appointment
from .serializers import ContactMessageSerializer, AppointmentSerializer

logger = logging.getLogger(__name__)


def _send_mail(subject, template_name, context, to_email, reply_to=None):
    """Render an HTML template and send an email. Returns True/False for success."""
    try:
        html_body = render_to_string(template_name, context)
        text_body = strip_tags(html_body)
        msg = EmailMultiAlternatives(
            subject=subject,
            body=text_body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[to_email],
            reply_to=[reply_to] if reply_to else None,
        )
        msg.attach_alternative(html_body, 'text/html')
        msg.send(fail_silently=False)
        return True
    except Exception as exc:
        logger.error(f'Email send failed ({subject} → {to_email}): {exc}')
        return False


class ContactMessageCreateView(generics.CreateAPIView):
    """
    POST /api/contact/
    Public endpoint — validates and stores a contact message, then:
      1. notifies the clinic inbox (aasthanaturecure6@gmail.com)
      2. sends an auto-reply confirmation to the sender
    """
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        contact_msg = serializer.save()

        clinic_sent = _send_mail(
            subject=f'New Contact Message: {contact_msg.subject}',
            template_name='emails/contact_notification.html',
            context={'msg': contact_msg, 'clinic_name': settings.CLINIC_NAME},
            to_email=settings.CLINIC_NOTIFICATION_EMAIL,
            reply_to=contact_msg.email,
        )

        _send_mail(
            subject='We received your message — Aastha Nature Cure Clinic',
            template_name='emails/contact_autoreply.html',
            context={'msg': contact_msg, 'clinic_name': settings.CLINIC_NAME},
            to_email=contact_msg.email,
        )

        if clinic_sent:
            contact_msg.email_sent = True
            contact_msg.save(update_fields=['email_sent'])

        return Response(
            ContactMessageSerializer(contact_msg).data,
            status=status.HTTP_201_CREATED,
        )


class AppointmentCreateView(generics.CreateAPIView):
    """
    POST /api/appointments/
    Public endpoint — validates and stores an appointment request, then:
      1. notifies the clinic inbox (aasthanaturecure6@gmail.com)
      2. sends a confirmation email to the patient
    """
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        appointment = serializer.save()

        clinic_sent = _send_mail(
            subject=f'New Appointment Request: {appointment.full_name} — {appointment.service}',
            template_name='emails/appointment_notification.html',
            context={'appt': appointment, 'clinic_name': settings.CLINIC_NAME},
            to_email=settings.CLINIC_NOTIFICATION_EMAIL,
            reply_to=appointment.email,
        )

        _send_mail(
            subject='Appointment Request Received — Aastha Nature Cure Clinic',
            template_name='emails/appointment_autoreply.html',
            context={'appt': appointment, 'clinic_name': settings.CLINIC_NAME},
            to_email=appointment.email,
        )

        if clinic_sent:
            appointment.email_sent = True
            appointment.save(update_fields=['email_sent'])

        return Response(
            AppointmentSerializer(appointment).data,
            status=status.HTTP_201_CREATED,
        )
