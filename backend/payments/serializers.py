from rest_framework import serializers
from .models import Payment

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['id', 'booking', 'amount', 'payment_method', 'stripe_payment_intent_id', 'status', 'created_at']
        read_only_fields = ['id', 'stripe_payment_intent_id', 'created_at']
