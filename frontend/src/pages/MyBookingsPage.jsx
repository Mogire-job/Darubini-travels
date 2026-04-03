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
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setBookings([]);
    setHasSearched(true);

    try {
      const allBookings = [];
      let page = 1;
      let hasMore = true;

      while (hasMore) {
        const response = await bookingsAPI.list();
        const results = response.data.results || response.data;
        const filtered = results.filter(b => 
          b.guest_email?.toLowerCase() === email.toLowerCase()
        );
        allBookings.push(...filtered);
        
        if (response.data.next) {
          page++;
        } else {
          hasMore = false;
        }
      }

      setBookings(allBookings);
      if (allBookings.length === 0) {
        setError('No bookings found for this email address');
      }
    } catch (err) {
      setError('Failed to search bookings');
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'declined':
        return 'status-declined';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return '';
    }
  };

  const getDeclineReasonLabel = (reason) => {
    if (!reason) return '';
    const labels = {
      maintenance: 'Under Maintenance',
      deadline_passed: 'Deadline Passed',
      fully_booked: 'Fully Booked',
      other: 'Other',
    };
    return labels[reason] || reason;
  };

  const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
  const pendingCount = bookings.filter(b => b.status === 'pending').length;
  const declinedCount = bookings.filter(b => b.status === 'declined').length;

  return (
    <div className="container">
      <div className="bookings-header">
        <h1>My Bookings</h1>
        <p>Track and manage your travel adventures</p>
      </div>

      {!hasSearched ? (
        <div className="bookings-search-form">
          <form onSubmit={handleSearch}>
            <div className="search-input-group">
              <input
                type="email"
                placeholder="Enter your email address to search bookings"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Searching...' : 'Search Bookings'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <>
          {error && (
            <div className="error-message">
              {error}
              <button className="btn-link" onClick={() => { setHasSearched(false); setError(''); }}>
                Try different email
              </button>
            </div>
          )}

          {bookings.length > 0 && (
            <>
              <div className="bookings-stats">
                <div className="stat-card">
                  <div className="stat-value confirmed">{confirmedCount}</div>
                  <div className="stat-label">Confirmed</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value pending">{pendingCount}</div>
                  <div className="stat-label">Pending</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value declined">{declinedCount}</div>
                  <div className="stat-label">Declined</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{bookings.length}</div>
                  <div className="stat-label">Total</div>
                </div>
              </div>

              <div className="bookings-list">
                {bookings.map((booking) => (
                  <div key={booking.id} className="booking-card slide-in">
                    <div className="booking-header">
                      <h3>{booking.tour_details?.name}</h3>
                      <div className="booking-ref">Ref: {booking.booking_reference}</div>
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
                        <span className="label">Total Price</span>
                        <span className="price">${booking.total_price}</span>
                      </div>
                    </div>
                    <div className="booking-status-row">
                      <span className={`status ${getStatusColor(booking.status)}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                      {booking.decline_reason && (
                        <span className="decline-reason">
                          ({getDeclineReasonLabel(booking.decline_reason)})
                        </span>
                      )}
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

              <button className="btn-link search-another" onClick={() => { setHasSearched(false); setBookings([]); }}>
                Search with different email
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
};
