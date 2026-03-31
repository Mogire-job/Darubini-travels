from rest_framework import serializers
from .models import Booking
from tours.models import Tour
from tours.serializers import TourSerializer

class BookingSerializer(serializers.ModelSerializer):
    tour_details = TourSerializer(source='tour', read_only=True)
    tour = serializers.PrimaryKeyRelatedField(queryset=Tour.objects.all())
    
    class Meta:
        model = Booking
        fields = ['id', 'user', 'tour', 'tour_details', 'booking_date', 'number_of_people', 'total_price', 'status', 'created_at']
        read_only_fields = ['id', 'user', 'total_price', 'created_at']
    
    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)
