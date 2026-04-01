import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toursAPI, bookingsAPI } from '../services/api';
import { useAuthStore } from '../services/store';
import './BookingPage.css';

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

export const BookingPage = () => {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const [formData, setFormData] = useState({
    guest_first_name: '',
    guest_last_name: '',
    guest_email: '',
    guest_phone: '',
    booking_date: '',
    number_of_people: 1,
    special_requests: '',
    emergency_contact: '',
    emergency_phone: '',
  });

  useEffect(() => {
    fetchTourDetails();
    loadPendingBooking();
  }, [tourId]);

  const fetchTourDetails = async () => {
    try {
      const response = await toursAPI.get(tourId);
      setTour(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load tour details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadPendingBooking = () => {
    const pending = localStorage.getItem('pendingBooking');
    const userData = useAuthStore.getState().user;
    
    if (pending) {
      try {
        const data = JSON.parse(pending);
        if (data.tourId === tourId) {
          setFormData({
            guest_first_name: data.guest_first_name || '',
            guest_last_name: data.guest_last_name || '',
            guest_email: data.guest_email || '',
            guest_phone: data.guest_phone || '',
            booking_date: data.booking_date || '',
            number_of_people: data.number_of_people || 1,
            special_requests: data.special_requests || '',
            emergency_contact: data.emergency_contact || '',
            emergency_phone: data.emergency_phone || '',
          });
          setTermsAccepted(data.termsAccepted || false);
        }
      } catch (e) {
        console.error('Error loading pending booking:', e);
      }
    } else if (userData) {
      setFormData((prev) => ({
        ...prev,
        guest_first_name: userData.first_name || '',
        guest_last_name: userData.last_name || '',
        guest_email: userData.email || '',
        guest_phone: userData.phone || '',
      }));
    }
  };

  const savePendingBooking = (data) => {
    localStorage.setItem('pendingBooking', JSON.stringify({
      ...data,
      tourId,
      termsAccepted,
    }));
  };

  const clearPendingBooking = () => {
    localStorage.removeItem('pendingBooking');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newData = {
      ...formData,
      [name]: name === 'number_of_people' ? parseInt(value) : value,
    };
    setFormData(newData);
    savePendingBooking(newData);
  };

  const handleTermsChange = (checked) => {
    setTermsAccepted(checked);
    savePendingBooking({ ...formData, termsAccepted: checked });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!termsAccepted) {
      setError('Please accept the terms and conditions');
      return;
    }

    if (!formData.booking_date) {
      setError('Please select a booking date');
      return;
    }

    if (!formData.guest_first_name || !formData.guest_last_name || !formData.guest_email || !formData.guest_phone) {
      setError('Please fill in all personal information fields');
      return;
    }
    
    if (!isAuthenticated) {
      savePendingBooking(formData);
      navigate(`/login?redirect=/booking/${tourId}`);
      return;
    }
    
    setSubmitting(true);
    setError('');

    try {
      const bookingData = {
        guest_first_name: formData.guest_first_name,
        guest_last_name: formData.guest_last_name,
        guest_email: formData.guest_email,
        guest_phone: formData.guest_phone,
        booking_date: formData.booking_date,
        number_of_people: formData.number_of_people,
        special_requests: formData.special_requests,
        emergency_contact: formData.emergency_contact,
        emergency_phone: formData.emergency_phone,
      };
      const response = await bookingsAPI.create(bookingData);
      clearPendingBooking();
      navigate(`/payment/${response.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="booking-container">
        <div className="booking-loading">
          <div className="loading-spinner"></div>
          <p>Loading tour details...</p>
        </div>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="booking-container">
        <div className="booking-error">
          <h3>Tour Not Found</h3>
          <p>The tour you're looking for doesn't exist.</p>
          <button className="btn btn-primary" onClick={() => navigate('/tours')}>
            Browse Tours
          </button>
        </div>
      </div>
    );
  }

  const totalPrice = tour.price * formData.number_of_people;
  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="tour-details">
          <div className="tour-image-preview">
            <MapPinIcon />
          </div>
          <h1>{tour.name}</h1>
          <p className="location">
            <MapPinIcon />
            {tour.location}
          </p>
          <p className="description">{tour.description}</p>
          
          <div className="tour-info-grid">
            <div className="tour-info-item">
              <ClockIcon />
              <div>
                <span className="info-label">Duration</span>
                <span className="info-value">{tour.duration} hours</span>
              </div>
            </div>
            <div className="tour-info-item">
              <UsersIcon />
              <div>
                <span className="info-label">Group Size</span>
                <span className="info-value">Max 12 people</span>
              </div>
            </div>
            <div className="tour-info-item">
              <CalendarIcon />
              <div>
                <span className="info-label">Availability</span>
                <span className="info-value">Year-round</span>
              </div>
            </div>
          </div>

          <div className="price-tag">
            <span className="price-label">Price per person</span>
            <span className="price-value">${tour.price}</span>
          </div>
        </div>

        <div className="booking-form-container">
          <h2>Book Your Adventure</h2>
          <p className="form-subtitle">Fill in the details below to reserve your spot</p>
          
          {!isAuthenticated && (
            <div className="guest-notice">
              <p>
                <strong>Almost there!</strong> Fill in your details below. You'll be asked to sign in or create an account before completing your booking.
              </p>
            </div>
          )}
          
          {error && (
            <div className="error-message">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 8v4M12 16h.01"/>
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-section">
              <h3>Personal Information</h3>
              <p className="section-description">Enter your details for the booking</p>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="guest_first_name">
                    <UserIcon />
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="guest_first_name"
                    name="guest_first_name"
                    value={formData.guest_first_name}
                    onChange={handleChange}
                    placeholder="John"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="guest_last_name">
                    <UserIcon />
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="guest_last_name"
                    name="guest_last_name"
                    value={formData.guest_last_name}
                    onChange={handleChange}
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="guest_email">
                    <MailIcon />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="guest_email"
                    name="guest_email"
                    value={formData.guest_email}
                    onChange={handleChange}
                    placeholder="john.doe@example.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="guest_phone">
                    <PhoneIcon />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="guest_phone"
                    name="guest_phone"
                    value={formData.guest_phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 8900"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Trip Details</h3>
              
              <div className="form-group">
                <label htmlFor="booking_date">
                  <CalendarIcon />
                  Tour Date *
                </label>
                <input
                  type="date"
                  id="booking_date"
                  name="booking_date"
                  value={formData.booking_date}
                  onChange={handleChange}
                  min={minDate}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="number_of_people">
                  <UsersIcon />
                  Number of Travelers *
                </label>
                <div className="people-selector">
                  <button
                    type="button"
                    onClick={() => {
                      const newData = { ...formData, number_of_people: Math.max(1, formData.number_of_people - 1) };
                      setFormData(newData);
                      savePendingBooking(newData);
                    }}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    id="number_of_people"
                    name="number_of_people"
                    value={formData.number_of_people}
                    onChange={handleChange}
                    min="1"
                    max="12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const newData = { ...formData, number_of_people: Math.min(12, formData.number_of_people + 1) };
                      setFormData(newData);
                      savePendingBooking(newData);
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Emergency Contact</h3>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="emergency_contact">Contact Name</label>
                  <input
                    type="text"
                    id="emergency_contact"
                    name="emergency_contact"
                    value={formData.emergency_contact}
                    onChange={handleChange}
                    placeholder="Emergency contact name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="emergency_phone">
                    <PhoneIcon />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="emergency_phone"
                    name="emergency_phone"
                    value={formData.emergency_phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 8900"
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Special Requests</h3>
              <div className="form-group">
                <label htmlFor="special_requests">Additional Notes</label>
                <textarea
                  id="special_requests"
                  name="special_requests"
                  value={formData.special_requests}
                  onChange={handleChange}
                  placeholder="Dietary restrictions, accessibility needs, celebrations, etc."
                  rows="3"
                />
              </div>
            </div>

            <div className="price-summary">
              <div className="summary-row">
                <span>${tour.price} x {formData.number_of_people} {formData.number_of_people === 1 ? 'person' : 'people'}</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Service fee</span>
                <span>$0.00</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="terms-checkbox">
              <input
                type="checkbox"
                id="terms"
                checked={termsAccepted}
                onChange={(e) => handleTermsChange(e.target.checked)}
              />
              <label htmlFor="terms">
                I agree to the <a href="#">Terms of Service</a> and <a href="#">Cancellation Policy</a>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting || !formData.booking_date || !formData.guest_first_name || !formData.guest_last_name || !formData.guest_email || !formData.guest_phone || !termsAccepted}
              className="btn btn-primary btn-book"
            >
              {submitting ? (
                <>
                  <span className="btn-spinner"></span>
                  Processing...
                </>
              ) : isAuthenticated ? (
                'Continue to Payment'
              ) : (
                'Continue to Payment'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
