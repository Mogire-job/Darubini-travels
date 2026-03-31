import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toursAPI } from '../services/api';
import { useTourStore } from '../services/store';
import './ToursPage.css';

const MountainIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 4L3 20h18L12 4z" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 4l5 8h-4l-1-3 4 8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const BeachIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="17" cy="5" r="3"/>
    <path d="M3 19c0-3.3 4-6 9-6s9 2.7 9 6"/>
    <path d="M2 19h20M6 19v-3M18 19v-5"/>
  </svg>
);

const ForestIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 3l-4 8h2l-3 6h10l-3-6h2l-4-8z" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 17v4"/>
  </svg>
);

const SafariIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="8"/>
    <path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3L6.3 17.7"/>
  </svg>
);

const DesertIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 21c3-3 6-6 9-6s6 3 9 6"/>
    <path d="M12 8c2 0 4 1 4 3s-2 3-4 3-4-1-4-3 2-3 4-3z"/>
    <circle cx="18" cy="6" r="2"/>
  </svg>
);

const CityIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="4" y="10" width="6" height="11"/>
    <rect x="14" y="6" width="6" height="15"/>
    <rect x="7" y="14" width="2" height="2"/>
    <rect x="10" y="14" width="2" height="2"/>
    <rect x="16" y="8" width="2" height="2"/>
    <rect x="19" y="8" width="2" height="2"/>
  </svg>
);

const CompassIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10"/>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
  </svg>
);

const TourPlaceholder = ({ index }) => {
  const icons = [<MountainIcon />, <BeachIcon />, <ForestIcon />, <SafariIcon />, <DesertIcon />, <CityIcon />];
  const IconComponent = icons[index % icons.length];
  return (
    <div className="tour-image">
      <div className="tour-image-bg">{IconComponent}</div>
      {index % 3 === 0 && <div className="tour-badge popular">Popular</div>}
      {index % 5 === 0 && <div className="tour-badge new">New</div>}
    </div>
  );
};

const HeroIcon = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{margin: '0 auto 20px', display: 'block', opacity: 0.3}}>
    <circle cx="50" cy="50" r="45" fill="white"/>
    <path d="M50 15C35 15 25 30 25 45C25 65 50 85 50 85C50 85 75 65 75 45C75 30 65 15 50 15Z" fill="rgba(139, 90, 43, 0.5)"/>
    <path d="M50 25C40 25 33 35 33 45C33 58 50 72 50 72C50 72 67 58 67 45C67 35 60 25 50 25Z" fill="white"/>
    <circle cx="50" cy="42" r="8" fill="rgba(139, 90, 43, 0.5)"/>
  </svg>
);

export const ToursPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const tours = useTourStore((state) => state.tours);
  const setTours = useTourStore((state) => state.setTours);

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    try {
      setLoading(true);
      const response = await toursAPI.list();
      setTours(response.data.results || response.data);
      setError('');
    } catch (err) {
      setError('Failed to load tours. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = (tourId) => {
    navigate(`/booking/${tourId}`);
  };

  if (loading) {
    return (
      <div>
        <div className="hero">
          <div className="hero-content">
            <h1>Discover Your Next Adventure</h1>
            <p>Explore breathtaking destinations and create unforgettable memories</p>
          </div>
        </div>
        <div className="tours-section">
          <div className="container">
            <div className="loading">
              <div className="loading-spinner"></div>
              <p>Loading amazing tours...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="hero">
        <div className="hero-content">
          <h1>Discover Your Next Adventure</h1>
          <p>Explore breathtaking destinations, immerse yourself in diverse cultures, and create memories that last a lifetime</p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">{tours.length}+</span>
              <span className="hero-stat-label">Destinations</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">500+</span>
              <span className="hero-stat-label">Happy Travelers</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">4.9</span>
              <span className="hero-stat-label">Average Rating</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tours-section">
        <div className="container">
          <div className="tours-header">
            <h2>Featured Tours</h2>
            <p>Handpicked experiences for the curious traveler</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          {tours.length === 0 ? (
            <div className="no-tours">
              <HeroIcon />
              <h3>No Tours Available</h3>
              <p>Check back soon for exciting new destinations!</p>
            </div>
          ) : (
            <div className="tours-grid">
              {tours.map((tour, index) => (
                <div key={tour.id} className="tour-card slide-in" style={{animationDelay: `${index * 0.1}s`}}>
                  {tour.image ? (
                    <div className="tour-image">
                      <img src={tour.image} alt={tour.name} />
                      {index % 3 === 0 && <div className="tour-badge popular">Popular</div>}
                    </div>
                  ) : (
                    <TourPlaceholder index={index} />
                  )}
                  <div className="tour-content">
                    <h3>{tour.name}</h3>
                    <div className="tour-location">
                      <CompassIcon />
                      <span>{tour.location}</span>
                    </div>
                    <p className="tour-description">{tour.description}</p>
                    <div className="tour-features">
                      <div className="tour-feature">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <path d="M12 6v6l4 2"/>
                        </svg>
                        <span>{tour.duration} hours</span>
                      </div>
                      <div className="tour-feature">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                          <circle cx="9" cy="7" r="4"/>
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                        <span>Small Group</span>
                      </div>
                    </div>
                    <div className="tour-footer">
                      <div className="tour-price">
                        ${tour.price}
                        <span>/person</span>
                      </div>
                      <button
                        className="btn-book"
                        onClick={() => handleBooking(tour.id)}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
