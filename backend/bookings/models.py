import random
import string
from django.db import models
from django.conf import settings
from tours.models import Tour

def generate_booking_reference():
    """Generate an 8-character booking reference"""
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))

class Booking(models.Model):
    """Booking model representing tour bookings"""
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('declined', 'Declined'),
        ('cancelled', 'Cancelled'),
    ]
    
    DECLINE_REASON_CHOICES = [
        ('maintenance', 'Under Maintenance'),
        ('deadline_passed', 'Booking Deadline Passed'),
        ('fully_booked', 'Fully Booked'),
        ('other', 'Other'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='bookings', null=True, blank=True)
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name='bookings')
    booking_date = models.DateField()
    number_of_people = models.IntegerField()
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    booking_reference = models.CharField(max_length=10, default=generate_booking_reference)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Guest booking information (for non-authenticated users)
    guest_first_name = models.CharField(max_length=100, blank=True, default='')
    guest_last_name = models.CharField(max_length=100, blank=True, default='')
    guest_email = models.EmailField(blank=True, default='')
    guest_phone = models.CharField(max_length=20, blank=True, default='')
    
    # Decline information
    decline_reason = models.CharField(max_length=20, choices=DECLINE_REASON_CHOICES, null=True, blank=True)
    decline_notes = models.TextField(blank=True, default='')
    
    class Meta:
        db_table = 'bookings'
        ordering = ['-created_at']
    
    def __str__(self):
        guest_name = f"{self.guest_first_name} {self.guest_last_name}" if self.guest_first_name else self.user.username
        return f"{guest_name} - {self.tour.name} ({self.booking_date})"
    
    def save(self, *args, **kwargs):
        """Auto-generate booking reference and calculate total price"""
        if not self.booking_reference:
            self.booking_reference = generate_booking_reference()
        self.total_price = self.tour.price * self.number_of_people
        super().save(*args, **kwargs)
