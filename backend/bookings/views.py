from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.conf import settings
from .models import Booking
from .serializers import BookingSerializer

class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    
    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return [IsAuthenticated()]
    
    def get_queryset(self):
        if self.request.user.is_authenticated:
            return Booking.objects.filter(user=self.request.user)
        return Booking.objects.none()
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    @action(detail=True, methods=['post'])
    def cancel(self, request, pk=None):
        booking = self.get_object()
        if booking.status == 'pending':
            booking.status = 'cancelled'
            booking.save()
            return Response({'status': 'Booking cancelled'})
        return Response({'error': 'Cannot cancel confirmed or cancelled booking'}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def track_booking(request):
    """Track a booking by email and reference"""
    email = request.data.get('email', '').strip().lower()
    reference = request.data.get('reference', '').strip().upper()
    
    if not email or not reference:
        return Response(
            {'error': 'Email and booking reference are required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    try:
        booking = Booking.objects.get(guest_email__iexact=email, booking_reference=reference)
    except Booking.DoesNotExist:
        return Response(
            {'error': 'No booking found with these details'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    serializer = BookingSerializer(booking)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([AllowAny])
def host_login(request):
    """Host admin login"""
    email = request.data.get('email', '').strip().lower()
    password = request.data.get('password', '')
    
    host_email = settings.HOST_EMAIL.lower() if hasattr(settings, 'HOST_EMAIL') else 'admin@darubini.com'
    host_password = settings.HOST_PASSWORD if hasattr(settings, 'HOST_PASSWORD') else 'darubini2026'
    
    if email == host_email and password == host_password:
        return Response({
            'success': True,
            'message': 'Host authenticated successfully',
            'host_name': 'Darubini Admin'
        })
    
    return Response(
        {'error': 'Invalid credentials'},
        status=status.HTTP_401_UNAUTHORIZED
    )


class HostBookingViewSet(viewsets.ModelViewSet):
    """Host admin endpoints for managing bookings"""
    serializer_class = BookingSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = Booking.objects.all()
        status_filter = self.request.query_params.get('status', None)
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        return queryset.order_by('-created_at')
    
    def get_paginate_by(self, request):
        # Disable pagination for host API - return all results
        return None
    
    @action(detail=True, methods=['post'])
    def confirm(self, request, pk=None):
        """Confirm a booking"""
        booking = self.get_object()
        if booking.status != 'pending':
            return Response(
                {'error': 'Only pending bookings can be confirmed'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        booking.status = 'confirmed'
        booking.save()
        serializer = self.get_serializer(booking)
        return Response({'message': 'Booking confirmed', 'booking': serializer.data})
    
    @action(detail=True, methods=['post'])
    def decline(self, request, pk=None):
        """Decline a booking with reason"""
        booking = self.get_object()
        if booking.status not in ['pending', 'confirmed']:
            return Response(
                {'error': 'Cannot decline this booking'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        decline_reason = request.data.get('decline_reason', 'other')
        decline_notes = request.data.get('decline_notes', '')
        
        booking.status = 'declined'
        booking.decline_reason = decline_reason
        booking.decline_notes = decline_notes
        booking.save()
        
        serializer = self.get_serializer(booking)
        return Response({'message': 'Booking declined', 'booking': serializer.data})
    
    @action(detail=True, methods=['post'])
    def restore(self, request, pk=None):
        """Restore a declined booking to pending"""
        booking = self.get_object()
        if booking.status != 'declined':
            return Response(
                {'error': 'Only declined bookings can be restored'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        booking.status = 'pending'
        booking.decline_reason = None
        booking.decline_notes = ''
        booking.save()
        
        serializer = self.get_serializer(booking)
        return Response({'message': 'Booking restored to pending', 'booking': serializer.data})
    
    @action(detail=True, methods=['post'])
    def cancel(self, request, pk=None):
        """Cancel a confirmed booking"""
        booking = self.get_object()
        if booking.status not in ['confirmed', 'pending']:
            return Response(
                {'error': 'Cannot cancel this booking'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        booking.status = 'cancelled'
        booking.save()
        
        serializer = self.get_serializer(booking)
        return Response({'message': 'Booking cancelled', 'booking': serializer.data})
