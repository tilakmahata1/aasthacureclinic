from django.db import models
from django.core.validators import RegexValidator

phone_validator = RegexValidator(
    regex=r'^[+]?[\d\s-]{7,15}$',
    message='Enter a valid phone number.',
)


class ContactMessage(models.Model):
    """A message submitted through the public Contact Us form."""

    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20, validators=[phone_validator])
    subject = models.CharField(max_length=150)
    message = models.TextField(max_length=2000)

    is_read = models.BooleanField(default=False)
    email_sent = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'contact_messages'
        ordering = ['-created_at']
        verbose_name = 'Contact Message'
        verbose_name_plural = 'Contact Messages'

    def __str__(self):
        return f'{self.name} — {self.subject}'


class Appointment(models.Model):
    """An appointment request submitted through the Book Appointment form."""

    TIME_SLOT_CHOICES = [
        ('Morning (7 AM – 10 AM)', 'Morning (7 AM – 10 AM)'),
        ('Midday (10 AM – 1 PM)', 'Midday (10 AM – 1 PM)'),
        ('Afternoon (1 PM – 4 PM)', 'Afternoon (1 PM – 4 PM)'),
        ('Evening (4 PM – 6 PM)', 'Evening (4 PM – 6 PM)'),
    ]

    STATUS_CHOICES = [
        ('pending', 'Pending Confirmation'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]

    full_name = models.CharField(max_length=100)
    age = models.PositiveSmallIntegerField(null=True, blank=True)
    phone = models.CharField(max_length=20, validators=[phone_validator])
    email = models.EmailField()
    service = models.CharField(max_length=150)
    preferred_date = models.DateField()
    preferred_time = models.CharField(max_length=50, choices=TIME_SLOT_CHOICES)
    notes = models.TextField(max_length=1500, blank=True)

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    email_sent = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'appointments'
        ordering = ['-created_at']
        verbose_name = 'Appointment'
        verbose_name_plural = 'Appointments'

    def __str__(self):
        return f'{self.full_name} — {self.service} on {self.preferred_date}'
