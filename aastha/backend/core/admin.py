from django.contrib import admin
from .models import ContactMessage, Appointment


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'phone', 'subject', 'is_read', 'email_sent', 'created_at']
    list_filter = ['is_read', 'email_sent', 'created_at']
    search_fields = ['name', 'email', 'phone', 'subject', 'message']
    readonly_fields = ['name', 'email', 'phone', 'subject', 'message', 'email_sent', 'created_at']
    ordering = ['-created_at']
    list_per_page = 25

    def has_add_permission(self, request):
        return False


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = [
        'full_name', 'service', 'preferred_date', 'preferred_time',
        'status', 'phone', 'email_sent', 'created_at',
    ]
    list_filter = ['status', 'service', 'preferred_date', 'email_sent']
    search_fields = ['full_name', 'email', 'phone', 'service']
    list_editable = ['status']
    readonly_fields = [
        'full_name', 'age', 'phone', 'email', 'service',
        'preferred_date', 'preferred_time', 'notes', 'email_sent', 'created_at',
    ]
    ordering = ['-created_at']
    list_per_page = 25

    def has_add_permission(self, request):
        return False
