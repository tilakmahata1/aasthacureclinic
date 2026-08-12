"""
Quick sanity-check for Gmail SMTP configuration.

Usage:
    python manage.py test_email your@email.com
"""
from django.conf import settings
from django.core.mail import send_mail
from django.core.management.base import BaseCommand, CommandError


class Command(BaseCommand):
    help = 'Send a test email to verify Gmail SMTP settings are working.'

    def add_arguments(self, parser):
        parser.add_argument('recipient', type=str, help='Email address to send the test message to')

    def handle(self, *args, **options):
        recipient = options['recipient']
        self.stdout.write(f'Sending test email to {recipient} via {settings.EMAIL_BACKEND} ...')
        try:
            send_mail(
                subject='Aastha Nature Cure Clinic — SMTP Test',
                message='If you received this, your Gmail SMTP configuration is working correctly! 🌸',
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[recipient],
                fail_silently=False,
            )
        except Exception as exc:
            raise CommandError(f'Failed to send test email: {exc}')

        self.stdout.write(self.style.SUCCESS('✓ Test email sent successfully!'))
