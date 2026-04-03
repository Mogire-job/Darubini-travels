import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingsAPI } from '../services/api';
import '../index.css';
import './TrackBookingPage.css';

const StatusDisplay = ({ status, declineReason }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          icon: '⏳',
          label: 'Pending',
          description: 'Your booking is awaiting confirmation from our team.',
          className: 'status-pending'
        };
      case 'confirmed':
        return {
          icon: '✅',
          label: 'Confirmed',
          description: 'Great news! Your booking has been confirmed.',
          className: 'status-confirmed'
        };
      case 'declined':
        return {
          icon: '❌',
          label: 'Declined',
          description: getDeclineDescription(declineReason),
          className: 'status-declined'
        };
      case 'cancelled':
        return {
          icon: '🚫',
          label: 'Cancelled',
          description: 'This booking has been cancelled.',
          className: 'status-cancelled'
        };
      default:
        return {
          icon: '❓',
          label: 'Unknown',
          description: 'Unknown status',
          className: 'status-default'
        };
    }
  };

  const getDeclineDescription = (reason) => {
    const descriptions = {
      maintenance: 'The tour is currently under maintenance and unavailable.',
      deadline_passed: 'The booking deadline has passed.',
      fully_booked: 'The tour is fully booked for the selected date.',
      other: 'Unfortunately, we could not proceed with your booking.'
    };
    return descriptions[reason] || descriptions.other;
  };

  const config = getStatusConfig();

  return (
    <div className={`status-display ${config.className}`}>
      <div className="status-icon">{config.icon}</div>
      <div className="status-label">{config.label}</div>
      <div className="status-description">{config.description}</div>
    </div>
  );
};

export const TrackBookingPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [reference, setReference] = useState('');
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBooking(null);
    setLoading(true);

    try {
      const response = await bookingsAPI.track(email, reference);
      setBooking(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'No booking found with these details');
    } finally {
      setLoading(false);
    }
  };

  const handleNewSearch = () => {
    setBooking(null);
    setEmail('');
    setReference('');
  };

  return (
    <div className="track-booking-page">
      <div className="track-booking-container">
        <div className="track-booking-header">
          <h1>Track Your Booking</h1>
          <p>Enter your email and booking reference to check your booking status</p>
        </div>

        {!booking ? (
          <form className="track-form" onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reference">Booking Reference</label>
              <input
                type="text"
                id="reference"
                value={reference}
                onChange={(e) => setReference(e.target.value.toUpperCase())}
                placeholder="e.g., ABC12345"
                required
                maxLength={10}
              />
            </div>

            <button type="submit" className="btn-track" disabled={loading}>
              {loading ? 'Searching...' : 'Track Booking'}
            </button>
          </form>
        ) : (
          <div className="booking-result">
            <div className="booking-reference-display">
              <span className="label">Booking Reference</span>
              <span className="reference-code">{booking.booking_reference}</span>
            </div>

            <StatusDisplay status={booking.status} declineReason={booking.decline_reason} />

            <div className="booking-details">
              <div className="detail-row">
                <span className="label">Guest Name</span>
                <span className="value">{booking.guest_first_name} {booking.guest_last_name}</span>
              </div>
              <div className="detail-row">
                <span className="label">Tour</span>
                <span className="value">{booking.tour_details?.name || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <span className="label">Date</span>
                <span className="value">{booking.booking_date}</span>
              </div>
              <div className="detail-row">
                <span className="label">Number of Guests</span>
                <span className="value">{booking.number_of_people}</span>
              </div>
              <div className="detail-row">
                <span className="label">Total Price</span>
                <span className="value price">${booking.total_price}</span>
              </div>
            </div>

            <button className="btn-new-search" onClick={handleNewSearch}>
              Track Another Booking
            </button>
          </div>
        )}

        <div className="track-booking-footer">
          <button className="back-link" onClick={() => navigate('/')}>
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};
