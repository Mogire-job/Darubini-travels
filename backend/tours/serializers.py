from rest_framework import serializers
from .models import Tour

class TourSerializer(serializers.ModelSerializer):
    booking_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Tour
        fields = ['id', 'name', 'location', 'description', 'price', 'duration', 'image', 'booking_count', 'created_at']
        read_only_fields = ['id', 'created_at']
    
    def get_booking_count(self, obj):
        return obj.bookings.count()
