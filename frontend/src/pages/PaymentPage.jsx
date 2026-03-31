import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { paymentsAPI, bookingsAPI } from '../services/api';
import './PaymentPage.css';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');

export const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchBookingDetails();
  }, [bookingId]);

  const fetchBookingDetails = async () => {
    try {
      const response = await bookingsAPI.get(bookingId);
      setBooking(response.data);
    } catch (err) {
      setError('Failed to load booking details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    setProcessing(true);
    setError('');

    try {
      // Initiate payment with Stripe
      const paymentResponse = await paymentsAPI.initiate(bookingId);
      const { client_secret, payment_id } = paymentResponse.data;

      // In a real app, you would use Stripe Elements here
      // For now, we'll simulate successful payment
      // For production, implement full Stripe card element integration

      // Confirm payment
      await paymentsAPI.confirm(paymentResponse.data.client_secret);

      // Redirect to success page
      navigate('/booking-success');
    } catch (err) {
      setError(err.response?.data?.error || 'Payment failed');
      console.error(err);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading...</div></div>;
  }

  if (!booking) {
    return (
      <div className="container">
        <div className="error-message">Booking not found</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="payment-container">
        <div className="payment-summary">
          <h2>Order Summary</h2>
          <div className="summary-item">
            <span>Tour:</span>
            <span>{booking.tour_details?.name}</span>
          </div>
          <div className="summary-item">
            <span>Date:</span>
            <span>{new Date(booking.booking_date).toLocaleDateString()}</span>
          </div>
          <div className="summary-item">
            <span>Travelers:</span>
            <span>{booking.number_of_people}</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-total">
            <span>Total Amount:</span>
            <span>${booking.total_price.toFixed(2)}</span>
          </div>
        </div>

        <div className="payment-form">
          <h2>Payment Details</h2>
          {error && <div className="error-message">{error}</div>}

          <div className="payment-info">
            <p>
              ℹ️ This is a demo payment form. In production, you would integrate with Stripe's payment elements for secure card processing.
            </p>
          </div>

          <div className="demo-card">
            <h3>Demo Card Information</h3>
            <p>Card Number: 4242 4242 4242 4242</p>
            <p>Expiry: Any future date</p>
            <p>CVC: Any 3 digits</p>
          </div>

          <button
            className="btn btn-pay"
            onClick={handlePayment}
            disabled={processing}
          >
            {processing ? 'Processing...' : `Pay $${booking.total_price.toFixed(2)}`}
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
            disabled={processing}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};
