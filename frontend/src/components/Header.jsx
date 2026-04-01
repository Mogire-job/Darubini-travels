import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../services/store';
import './Header.css';

const Logo = () => (
  <svg className="logo-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" fill="url(#logoGradient)" />
    <path d="M50 15C35 15 25 30 25 45C25 65 50 85 50 85C50 85 75 65 75 45C75 30 65 15 50 15Z" fill="#FFF8F0" />
    <path d="M50 25C40 25 33 35 33 45C33 58 50 72 50 72C50 72 67 58 67 45C67 35 60 25 50 25Z" fill="url(#logoGradient)" />
    <circle cx="50" cy="42" r="8" fill="#FFF8F0" />
    <path d="M20 55L35 48L50 52L75 45" stroke="#FFF8F0" strokeWidth="2" strokeLinecap="round" />
    <defs>
      <linearGradient id="logoGradient" x1="25" y1="25" x2="75" y2="75" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8B5A2B" />
        <stop offset="1" stopColor="#D2691E" />
      </linearGradient>
    </defs>
  </svg>
);

export const Header = () => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getInitials = (username) => {
    if (!username) return '?';
    return username.slice(0, 2).toUpperCase();
  };

  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo" onClick={() => navigate('/')}>
          <Logo />
          <div>
            <h1>Darubini Travels</h1>
            <div className="logo-subtitle">Adventure Awaits</div>
          </div>
        </div>

        <nav className="nav">
          {isAuthenticated ? (
            <>
              <button className="nav-link" onClick={() => navigate('/')}>
                Home
              </button>
              <button className="nav-link" onClick={() => navigate('/tours')}>
                Tours
              </button>
              <button className="nav-link" onClick={() => navigate('/my-bookings')}>
                My Bookings
              </button>
              <div className="user-menu">
                <div className="user-avatar">{getInitials(user?.username)}</div>
                <span className="user-name">{user?.username}</span>
                <button className="nav-link logout" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <button className="nav-link" onClick={() => navigate('/')}>
                Home
              </button>
              <button className="nav-link" onClick={() => navigate('/login')}>
                Login
              </button>
              <button className="nav-link btn-register" onClick={() => navigate('/register')}>
                Register
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
