import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SuccessPage.css';

const CheckmarkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Confetti = () => {
  const colors = ['#8B5A2B', '#D2691E', '#228B22', '#4CAF50', '#FFD700', '#FF6B6B'];
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
  }));

  return (
    <div className="confetti-container">
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            backgroundColor: piece.color,
            transform: `rotate(${piece.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export const BookingSuccessPage = () => {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="success-container">
      {showConfetti && <Confetti />}
      <div className="success-box slide-in">
        <div className="success-icon">
          <CheckmarkIcon />
        </div>
        <h1>Booking Confirmed!</h1>
        <p>Congratulations! Your adventure awaits.</p>
        
        <div className="success-message">
          <p>
            You will receive a confirmation email shortly with all the details about your upcoming tour. 
            Get ready for an unforgettable experience!
          </p>
        </div>

        <div className="booking-details">
          <div className="booking-detail">
            <span className="booking-detail-label">Booking ID</span>
            <span className="booking-detail-value">#DB{Date.now().toString().slice(-6)}</span>
          </div>
          <div className="booking-detail">
            <span className="booking-detail-label">Status</span>
            <span className="booking-detail-value" style={{color: 'var(--success-color)'}}>Confirmed</span>
          </div>
          <div className="booking-detail">
            <span className="booking-detail-label">Next Step</span>
            <span className="booking-detail-value">Check your email</span>
          </div>
        </div>

        <div className="button-group">
          <button
            className="btn btn-primary"
            onClick={() => navigate('/my-bookings')}
          >
            View My Bookings
          </button>
          <button
            className="btn btn-outline"
            onClick={() => navigate('/tours')}
          >
            Browse More Tours
          </button>
        </div>
      </div>
    </div>
  );
};
