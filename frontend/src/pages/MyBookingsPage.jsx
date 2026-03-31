import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingsAPI } from '../services/api';
import './MyBookingsPage.css';

const SuitcaseIcon = () => (
  <svg className="no-bookings-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="7" width="20" height="14" rx="2"/>
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
    <path d="M12 12v4"/>
    <path d="M8 12h8"/>
  </svg>
);

export const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await bookingsAPI.list();
      setBookings(response.data.results || response.data);
      setError('');
    } catch (err) {
      setError('Failed to load bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await bookingsAPI.cancel(bookingId);
        setBookings(bookings.map((b) =>
          b.id === bookingId ? { ...b, status: 'cancelled' } : b
        ));
      } catch (err) {
        setError('Failed to cancel booking');
      }
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="bookings-header">
          <h1>My Bookings</h1>
        </div>
        <div className="loading">Loading your bookings...</div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return '';
    }
  };

  const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
  const pendingCount = bookings.filter(b => b.status === 'pending').length;

  return (
    <div className="container">
      <div className="bookings-header">
        <h1>My Bookings</h1>
        <p>Track and manage your travel adventures</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {bookings.length === 0 ? (
        <div className="no-bookings">
          <SuitcaseIcon />
          <h3>No Bookings Yet</h3>
          <p>Start planning your next adventure! Browse our tours and book your dream destination.</p>
          <button className="btn btn-primary" onClick={() => navigate('/tours')}>
            Explore Tours
          </button>
        </div>
      ) : (
        <>
          <div style={{display: 'flex', gap: '20px', marginBottom: '30px'}}>
            <div style={{
              flex: 1,
              background: 'white',
              padding: '20px',
              borderRadius: 'var(--border-radius-md)',
              boxShadow: 'var(--shadow-sm)',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '32px', fontWeight: '700', color: 'var(--success-color)'}}>
                {confirmedCount}
              </div>
              <div style={{color: 'var(--text-light)', fontSize: '14px'}}>Confirmed</div>
            </div>
            <div style={{
              flex: 1,
              background: 'white',
              padding: '20px',
              borderRadius: 'var(--border-radius-md)',
              boxShadow: 'var(--shadow-sm)',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '32px', fontWeight: '700', color: 'var(--warning-color)'}}>
                {pendingCount}
              </div>
              <div style={{color: 'var(--text-light)', fontSize: '14px'}}>Pending</div>
            </div>
            <div style={{
              flex: 1,
              background: 'white',
              padding: '20px',
              borderRadius: 'var(--border-radius-md)',
              boxShadow: 'var(--shadow-sm)',
              textAlign: 'center'
            }}>
              <div style={{fontSize: '32px', fontWeight: '700', color: 'var(--primary-color)'}}>
                {bookings.length}
              </div>
              <div style={{color: 'var(--text-light)', fontSize: '14px'}}>Total</div>
            </div>
          </div>

          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-card slide-in">
                <div className="booking-header">
                  <h3>{booking.tour_details?.name}</h3>
                  <span className={`status ${getStatusColor(booking.status)}`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </div>
                <div className="booking-details">
                  <div className="detail-item">
                    <span className="label">Location</span>
                    <span>{booking.tour_details?.location}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Date</span>
                    <span>{new Date(booking.booking_date).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Travelers</span>
                    <span>{booking.number_of_people} {booking.number_of_people === 1 ? 'person' : 'people'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Booking ID</span>
                    <span>#{booking.id}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Total Price</span>
                    <span className="price">${booking.total_price}</span>
                  </div>
                </div>
                {booking.status === 'pending' && (
                  <div className="booking-actions">
                    <button
                      className="btn-cancel"
                      onClick={() => handleCancel(booking.id)}
                    >
                      Cancel Booking
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
