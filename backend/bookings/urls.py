from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import BookingViewSet, HostBookingViewSet, track_booking, host_login

router = DefaultRouter()
router.register(r'', BookingViewSet, basename='booking')

urlpatterns = [
    path('', include(router.urls)),
    path('track/', track_booking, name='track_booking'),
    path('host/login/', host_login, name='host_login'),
    path('host/bookings/', HostBookingViewSet.as_view({'get': 'list', 'post': 'create'}), name='host_bookings'),
    path('host/bookings/<int:pk>/', HostBookingViewSet.as_view({'get': 'retrieve', 'put': 'update', 'delete': 'destroy'}), name='host_booking_detail'),
    path('host/bookings/<int:pk>/confirm/', HostBookingViewSet.as_view({'post': 'confirm'}), name='host_booking_confirm'),
    path('host/bookings/<int:pk>/decline/', HostBookingViewSet.as_view({'post': 'decline'}), name='host_booking_decline'),
    path('host/bookings/<int:pk>/restore/', HostBookingViewSet.as_view({'post': 'restore'}), name='host_booking_restore'),
    path('host/bookings/<int:pk>/cancel/', HostBookingViewSet.as_view({'post': 'cancel'}), name='host_booking_cancel'),
]
