import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { hostAPI } from '../services/api';
import '../index.css';
import './HostLoginPage.css';

export const HostLoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await hostAPI.login(email, password);
      if (response.data.success) {
        localStorage.setItem('host_auth', 'true');
        localStorage.setItem('host_name', response.data.host_name || 'Admin');
        navigate('/host/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="host-login-page" style={{ minHeight: 'calc(100vh - 200px)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFF8F0', padding: '40px 20px' }}>
      <div className="host-login-container" style={{ background: 'white', borderRadius: '20px', padding: '48px', boxShadow: '0 8px 24px rgba(62, 39, 35, 0.2)', maxWidth: '420px', width: '100%' }}>
        <div className="host-login-header" style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', color: '#3E2723', marginBottom: '8px' }}>Host Dashboard</h1>
          <p style={{ color: '#5D4037', fontSize: '14px' }}>Enter your credentials to access the booking management system</p>
        </div>

        <form className="host-login-form" onSubmit={handleSubmit} style={{}}>
          {error && <div className="error-message" style={{ background: 'rgba(198, 40, 40, 0.1)', color: '#C62828', padding: '14px 16px', borderRadius: '6px', marginBottom: '20px', fontSize: '14px', border: '1px solid rgba(198, 40, 40, 0.2)' }}>{error}</div>}
          
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', color: '#3E2723', fontWeight: '600', fontSize: '14px' }}>Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter host email"
              required
              style={{ width: '100%', padding: '14px 16px', border: '2px solid #D7CCC8', borderRadius: '12px', fontSize: '15px' }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '8px', color: '#3E2723', fontWeight: '600', fontSize: '14px' }}>Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
              style={{ width: '100%', padding: '14px 16px', border: '2px solid #D7CCC8', borderRadius: '12px', fontSize: '15px' }}
            />
          </div>

          <button type="submit" className="btn-host-login" disabled={loading} style={{ width: '100%', padding: '16px', background: 'linear-gradient(135deg, #8B5A2B 0%, #D2691E 100%)', color: 'white', border: 'none', borderRadius: '12px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', marginTop: '8px' }}>
            {loading ? 'Authenticating...' : 'Access Dashboard'}
          </button>
        </form>

        <div className="host-login-footer" style={{ textAlign: 'center', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #D7CCC8' }}>
          <button className="back-link" onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: '#8B5A2B', fontSize: '14px', cursor: 'pointer', textDecoration: 'underline' }}>
            ← Back to Website
          </button>
        </div>
      </div>
    </div>
  );
};
