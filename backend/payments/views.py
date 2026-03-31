from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Payment
from .serializers import PaymentSerializer
from bookings.models import Booking
import stripe
from django.conf import settings

# Only set Stripe API key if configured (prevent crash if key is not set)
try:
    if settings.STRIPE_SECRET_KEY and not settings.STRIPE_SECRET_KEY.startswith('sk_test_your'):
        stripe.api_key = settings.STRIPE_SECRET_KEY
except Exception as e:
    # Silently fail if Stripe setup fails - it's optional for demo mode
    pass

class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]

    @action(detail=False, methods=['post'])
    def initiate(self, request):
        try:
            if not settings.STRIPE_SECRET_KEY:
                return Response({'error': 'Stripe API key not configured'}, status=status.HTTP_400_BAD_REQUEST)
            
            booking_id = request.data.get('booking_id')
            booking = Booking.objects.get(id=booking_id, user=request.user)
            
            # Create Stripe PaymentIntent
            intent = stripe.PaymentIntent.create(
                amount=int(booking.total_price * 100),  # Amount in cents
                currency='usd',
                metadata={'booking_id': booking_id}
            )
            
            # Create payment record
            payment = Payment.objects.create(
                booking=booking,
                amount=booking.total_price,
                stripe_payment_intent_id=intent.id
            )
            
            return Response({
                'client_secret': intent.client_secret,
                'payment_id': payment.id
            })
        except Booking.DoesNotExist:
            return Response({'error': 'Booking not found'}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['post'])
    def confirm(self, request):
        try:
            if not settings.STRIPE_SECRET_KEY:
                return Response({'error': 'Stripe API key not configured'}, status=status.HTTP_400_BAD_REQUEST)
            
            payment_intent_id = request.data.get('payment_intent_id')
            
            # Retrieve the PaymentIntent from Stripe
            intent = stripe.PaymentIntent.retrieve(payment_intent_id)
            
            if intent.status == 'succeeded':
                # Update payment status
                payment = Payment.objects.get(stripe_payment_intent_id=payment_intent_id)
                payment.status = 'completed'
                payment.save()
                
                # Update booking status
                booking = payment.booking
                booking.status = 'confirmed'
                booking.save()
                
                return Response({
                    'status': 'Payment confirmed',
                    'booking_id': booking.id
                })
            
            return Response({'error': 'Payment not successful'}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
