import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toursAPI } from '../services/api';
import './LandingPage.css';

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10"/>
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

const CompassIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10"/>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
  </svg>
);

const MapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
    <line x1="8" y1="2" x2="8" y2="18"/>
    <line x1="16" y1="6" x2="16" y2="22"/>
  </svg>
);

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

const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

export const LandingPage = () => {
  const [featuredTours, setFeaturedTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedTours();
  }, []);

  const fetchFeaturedTours = async () => {
    try {
      const response = await toursAPI.list();
      const tours = response.data.results || response.data;
      setFeaturedTours(tours.slice(0, 3));
    } catch (err) {
      console.error('Failed to fetch tours:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleExploreTours = () => {
    const isAuthenticated = localStorage.getItem('access_token');
    if (isAuthenticated) {
      navigate('/tours');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Discover Your Next Adventure</h1>
          <p>Explore breathtaking destinations, immerse yourself in diverse cultures, and create memories that last a lifetime with Darubini Travels.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary btn-large" onClick={handleExploreTours}>
              Explore Tours
            </button>
            <Link to="/register" className="btn btn-outline btn-large">
              Create Account
            </Link>
          </div>
          <div className="hero-features">
            <div className="hero-feature">
              <GlobeIcon />
              <span>50+ Destinations</span>
            </div>
            <div className="hero-feature">
              <CompassIcon />
              <span>Expert Guides</span>
            </div>
            <div className="hero-feature">
              <StarIcon />
              <span>4.9 Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>Who We Are</h2>
            <div className="section-divider"></div>
          </div>
          
          <div className="about-content">
            <div className="about-text">
              <p className="about-lead">
                Darubini Travels is your gateway to extraordinary adventures. With years of experience, 
                we've crafted unforgettable travel experiences for adventurers seeking authentic connections 
                with diverse cultures and breathtaking landscapes.
              </p>
              <p>
                Founded on the belief that travel should be transformative, we specialize in small-group 
                tours that prioritize meaningful encounters over tourist traps. Our expert local guides 
                bring each destination to life with stories, traditions, and hidden gems you won't find 
                in any guidebook.
              </p>
              <div className="about-values">
                <div className="value-item">
                  <div className="value-icon">
                    <UsersIcon />
                  </div>
                  <h4>Small Groups</h4>
                  <p>Intimate experiences with no more than 12 travelers per tour</p>
                </div>
                <div className="value-item">
                  <div className="value-icon">
                    <MapIcon />
                  </div>
                  <h4>Local Expertise</h4>
                  <p>Expert guides who know their homeland like the back of their hand</p>
                </div>
                <div className="value-item">
                  <div className="value-icon">
                    <MountainIcon />
                  </div>
                  <h4>Authentic Adventures</h4>
                  <p>Real experiences that connect you with local cultures</p>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="about-image-placeholder">
                <GlobeIcon />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <div className="section-divider"></div>
            <p className="section-subtitle">Book your dream adventure in three simple steps</p>
          </div>
          
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-icon">
                <MountainIcon />
              </div>
              <h3>Browse Tours</h3>
              <p>Explore our curated collection of tours and find your perfect adventure</p>
            </div>
            <div className="step-connector">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-icon">
                <BeachIcon />
              </div>
              <h3>Book Your Spot</h3>
              <p>Select your dates, number of travelers, and complete your booking</p>
            </div>
            <div className="step-connector">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-icon">
                <CompassIcon />
              </div>
              <h3>Start Exploring</h3>
              <p>Embark on your adventure and create unforgettable memories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Destinations</h2>
            <div className="section-divider"></div>
            <p className="section-subtitle">Discover our most popular tours</p>
          </div>
          
          {loading ? (
            <div className="loading">Loading tours...</div>
          ) : featuredTours.length > 0 ? (
            <div className="featured-grid">
              {featuredTours.map((tour, index) => (
                <div key={tour.id} className="featured-card" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="featured-card-image">
                    <div className="featured-card-placeholder">
                      <MountainIcon />
                    </div>
                    <div className="featured-badge">Featured</div>
                  </div>
                  <div className="featured-card-content">
                    <h3>{tour.name}</h3>
                    <p className="featured-location">📍 {tour.location}</p>
                    <p className="featured-description">{tour.description}</p>
                    <div className="featured-meta">
                      <span className="featured-duration">⏱ {tour.duration} hours</span>
                      <span className="featured-price">${tour.price}/person</span>
                    </div>
                    <button className="btn btn-primary" onClick={handleExploreTours}>
                      View Tour
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-tours">
              <p>Tours coming soon! Check back later.</p>
            </div>
          )}
          
          <div className="featured-cta">
            <button className="btn btn-outline btn-large" onClick={handleExploreTours}>
              View All Tours →
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Adventure?</h2>
            <p>Join thousands of travelers who have discovered the world with Darubini Travels</p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-white btn-large">
                Get Started Free
              </Link>
              <Link to="/login" className="btn btn-outline-white btn-large">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
