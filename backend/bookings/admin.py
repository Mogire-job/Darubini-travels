from django.contrib import admin
from .models import Booking

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ['user', 'tour', 'booking_date', 'number_of_people', 'total_price', 'status']
    list_filter = ['status', 'booking_date', 'created_at']
    search_fields = ['user__username', 'tour__name']
    readonly_fields = ['total_price', 'created_at', 'updated_at']
    fieldsets = (
        ('Booking Details', {
            'fields': ('user', 'tour', 'booking_date', 'number_of_people', 'total_price', 'status')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

