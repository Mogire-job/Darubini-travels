from rest_framework import serializers
from .models import Booking
from tours.models import Tour
from tours.serializers import TourSerializer

class BookingSerializer(serializers.ModelSerializer):
    tour_details = TourSerializer(source='tour', read_only=True)
    tour = serializers.PrimaryKeyRelatedField(queryset=Tour.objects.all())
    
    class Meta:
        model = Booking
        fields = [
            'id', 
            'booking_reference',
            'user', 
            'tour', 
            'tour_details', 
            'booking_date', 
            'number_of_people', 
            'total_price', 
            'status', 
            'created_at',
            'guest_first_name',
            'guest_last_name',
            'guest_email',
            'guest_phone',
            'decline_reason',
            'decline_notes',
        ]
        read_only_fields = ['id', 'booking_reference', 'user', 'total_price', 'created_at']
    
    def create(self, validated_data):
        # If user is authenticated, use their info
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['user'] = request.user
            # Also populate guest fields from user profile
            if not validated_data.get('guest_first_name'):
                validated_data['guest_first_name'] = request.user.first_name
            if not validated_data.get('guest_last_name'):
                validated_data['guest_last_name'] = request.user.last_name
            if not validated_data.get('guest_email'):
                validated_data['guest_email'] = request.user.email
            if not validated_data.get('guest_phone'):
                validated_data['guest_phone'] = request.user.phone_number or ''
        return super().create(validated_data)
