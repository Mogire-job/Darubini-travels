from django.db import models
from django.conf import settings
from tours.models import Tour

class Booking(models.Model):
    """Booking model representing tour bookings"""
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='bookings', null=True, blank=True)
    tour = models.ForeignKey(Tour, on_delete=models.CASCADE, related_name='bookings')
    booking_date = models.DateField()
    number_of_people = models.IntegerField()
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Guest booking information (for non-authenticated users)
    guest_first_name = models.CharField(max_length=100, blank=True)
    guest_last_name = models.CharField(max_length=100, blank=True)
    guest_email = models.EmailField(blank=True)
    guest_phone = models.CharField(max_length=20, blank=True)
    
    class Meta:
        db_table = 'bookings'
        ordering = ['-created_at']
    
    def __str__(self):
        guest_name = f"{self.guest_first_name} {self.guest_last_name}" if self.guest_first_name else self.user.username
        return f"{guest_name} - {self.tour.name} ({self.booking_date})"
    
    def save(self, *args, **kwargs):
        """Auto-calculate total price"""
        self.total_price = self.tour.price * self.number_of_people
        super().save(*args, **kwargs)
