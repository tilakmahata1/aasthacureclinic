from datetime import date
from rest_framework import serializers
from .models import ContactMessage, Appointment


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'phone', 'subject', 'message', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_name(self, value):
        value = value.strip()
        if len(value) < 2:
            raise serializers.ValidationError('Name must be at least 2 characters.')
        return value

    def validate_message(self, value):
        value = value.strip()
        if len(value) < 10:
            raise serializers.ValidationError('Message should be at least 10 characters.')
        return value

    def validate_subject(self, value):
        return value.strip()


class AppointmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = [
            'id', 'full_name', 'age', 'phone', 'email', 'service',
            'preferred_date', 'preferred_time', 'notes', 'status', 'created_at',
        ]
        read_only_fields = ['id', 'status', 'created_at']

    def validate_full_name(self, value):
        value = value.strip()
        if len(value) < 2:
            raise serializers.ValidationError('Name must be at least 2 characters.')
        return value

    def validate_preferred_date(self, value):
        if value < date.today():
            raise serializers.ValidationError('Preferred date cannot be in the past.')
        return value

    def validate_age(self, value):
        if value is not None and (value < 1 or value > 120):
            raise serializers.ValidationError('Enter a valid age.')
        return value
