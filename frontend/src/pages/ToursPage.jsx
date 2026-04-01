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

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <path d="M21 21l-4.35-4.35"/>
  </svg>
);

const CATEGORIES = [
  { id: 'all', name: 'All Tours', icon: <CompassIcon /> },
  { id: 'mountain', name: 'Mountains', icon: <MountainIcon /> },
  { id: 'beach', name: 'Beaches', icon: <BeachIcon /> },
  { id: 'forest', name: 'Nature', icon: <ForestIcon /> },
  { id: 'safari', name: 'Safari', icon: <SafariIcon /> },
  { id: 'city', name: 'City', icon: <CityIcon /> },
];

const TourPlaceholder = ({ index }) => {
  const icons = [<MountainIcon />, <BeachIcon />, <ForestIcon />, <SafariIcon />, <CityIcon />];
  const IconComponent = icons[index % icons.length];
  return (
    <div className="tour-image">
      <div className="tour-image-bg">{IconComponent}</div>
      {index % 3 === 0 && <div className="tour-badge popular">Popular</div>}
      {index % 5 === 0 && <div className="tour-badge new">New</div>}
    </div>
  );
};

export const ToursPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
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

  const getCategoryMatch = (tourName, tourLocation) => {
    const name = tourName.toLowerCase();
    const location = tourLocation.toLowerCase();
    
    if (name.includes('mountain') || name.includes('hiking') || location.includes('mountain') || location.includes('alps') || location.includes('himalaya')) {
      return 'mountain';
    }
    if (name.includes('beach') || name.includes('coast') || location.includes('beach') || location.includes('coast') || location.includes('island')) {
      return 'beach';
    }
    if (name.includes('forest') || name.includes('jungle') || location.includes('forest') || location.includes('amazon')) {
      return 'forest';
    }
    if (name.includes('safari') || name.includes('wildlife') || location.includes('safari') || location.includes('africa')) {
      return 'safari';
    }
    if (name.includes('city') || name.includes('urban') || location.includes('city') || location.includes('paris') || location.includes('london') || location.includes('tokyo')) {
      return 'city';
    }
    return 'other';
  };

  const filteredTours = tours.filter((tour) => {
    const matchesSearch = 
      tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tour.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = 
      activeCategory === 'all' || 
      getCategoryMatch(tour.name, tour.location) === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div>
        <div className="tours-hero">
          <div className="tours-hero-content">
            <h1>Explore Our Tours</h1>
            <p>Find your perfect adventure from our curated collection</p>
          </div>
        </div>
        <div className="tours-container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading amazing tours...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="tours-hero">
        <div className="tours-hero-content">
          <h1>Explore Our Tours</h1>
          <p>Find your perfect adventure from our curated collection</p>
          <div className="search-bar">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search by destination or tour name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="tours-container">
        <div className="filter-bar">
          <div className="category-filters">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.icon}
                <span>{category.name}</span>
              </button>
            ))}
          </div>
          <div className="results-count">
            {filteredTours.length} {filteredTours.length === 1 ? 'tour' : 'tours'} found
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        {filteredTours.length === 0 ? (
          <div className="no-tours">
            <CompassIcon />
            <h3>No Tours Found</h3>
            <p>Try adjusting your search or filter criteria</p>
            <button 
              className="btn btn-primary"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="tours-grid">
            {filteredTours.map((tour, index) => (
              <div key={tour.id} className="tour-card" style={{animationDelay: `${index * 0.05}s`}}>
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
  );
};
