import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toursAPI, bookingsAPI } from '../services/api';
import { useBookingStore } from '../services/store';
import './BookingPage.css';

export const BookingPage = () => {
  const { tourId } = useParams();
  const navigate = useNavigate();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    booking_date: '',
    number_of_people: 1,
  });

  useEffect(() => {
    fetchTourDetails();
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'number_of_people' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const bookingData = {
        ...formData,
        tour: tourId,
      };
      const response = await bookingsAPI.create(bookingData);
      // Navigate to payment page
      navigate(`/payment/${response.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading...</div></div>;
  }

  if (!tour) {
    return (
      <div className="container">
        <div className="error-message">Tour not found</div>
      </div>
    );
  }

  const totalPrice = tour.price * formData.number_of_people;

  return (
    <div className="container">
      <div className="booking-container">
        <div className="tour-details">
          <h1>{tour.name}</h1>
          <p className="location">📍 {tour.location}</p>
          <p className="description">{tour.description}</p>
          <div className="meta">
            <div className="meta-item">
              <span className="label">Duration:</span>
              <span className="value">{tour.duration} hours</span>
            </div>
            <div className="meta-item">
              <span className="label">Price per person:</span>
              <span className="value">${tour.price}</span>
            </div>
          </div>
        </div>

        <div className="booking-form-container">
          <h2>Book Your Tour</h2>
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-group">
              <label htmlFor="booking_date">Booking Date *</label>
              <input
                type="date"
                id="booking_date"
                name="booking_date"
                value={formData.booking_date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="number_of_people">Number of People *</label>
              <div className="people-selector">
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      number_of_people: Math.max(1, prev.number_of_people - 1),
                    }))
                  }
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
                  required
                />
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      number_of_people: prev.number_of_people + 1,
                    }))
                  }
                >
                  +
                </button>
              </div>
            </div>

            <div className="price-summary">
              <div className="summary-row">
                <span>${tour.price}</span>
                <span>x {formData.number_of_people} people</span>
              </div>
              <div className="summary-total">
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || !formData.booking_date}
              className="btn btn-primary"
            >
              {submitting ? 'Creating Booking...' : 'Continue to Payment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
