import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { hostAPI } from '../services/api';
import '../index.css';
import './HostDashboardPage.css';

const StatusBadge = ({ status }) => {
  const statusClasses = {
    pending: 'status-pending',
    confirmed: 'status-confirmed',
    declined: 'status-declined',
    cancelled: 'status-cancelled',
  };

  return (
    <span className={`status-badge ${statusClasses[status] || 'status-default'}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const DeclineModal = ({ booking, onClose, onDecline }) => {
  const [reason, setReason] = useState('maintenance');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onDecline(booking.id, reason, notes);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Decline Booking</h3>
        <p>Booking Reference: <strong>{booking.booking_reference}</strong></p>
        <p>Guest: <strong>{booking.guest_first_name} {booking.guest_last_name}</strong></p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Reason for Decline</label>
            <select value={reason} onChange={(e) => setReason(e.target.value)}>
              <option value="maintenance">Under Maintenance</option>
              <option value="deadline_passed">Booking Deadline Passed</option>
              <option value="fully_booked">Fully Booked</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Additional Notes (Optional)</label>
            <textarea 
              value={notes} 
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any additional notes for the customer..."
              rows={3}
            />
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-decline">Decline Booking</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const BookingDetailModal = ({ booking, onClose, onConfirm, onDecline, actionLoading }) => {
  const [showDeclineForm, setShowDeclineForm] = useState(false);
  const [declineReason, setDeclineReason] = useState('maintenance');
  const [declineNotes, setDeclineNotes] = useState('');

  const handleDecline = () => {
    onDecline(booking.id, declineReason, declineNotes);
  };

  const getDeclineReasonLabel = (reason) => {
    const labels = {
      maintenance: 'Under Maintenance',
      deadline_passed: 'Booking Deadline Passed',
      fully_booked: 'Fully Booked',
      other: 'Other',
    };
    return labels[reason] || reason;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content booking-detail-modal" onClick={(e) => e.stopPropagation()}>
        <h2 style={{ marginBottom: '24px', color: '#3E2723' }}>Booking Details</h2>
        
        <div style={{ background: '#FAF6F0', padding: '20px', borderRadius: '12px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '24px', fontWeight: '700', color: '#8B5A2B', fontFamily: 'monospace' }}>{booking.booking_reference}</span>
            <StatusBadge status={booking.status} />
          </div>
          {booking.decline_reason && (
            <div style={{ color: '#C62828', fontSize: '14px', marginTop: '8px' }}>
              Declined: {getDeclineReasonLabel(booking.decline_reason)}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', color: '#5D4037', marginBottom: '12px', borderBottom: '1px solid #D7CCC8', paddingBottom: '8px' }}>Guest Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <p style={{ fontSize: '12px', color: '#8D6E63', marginBottom: '4px' }}>Full Name</p>
              <p style={{ fontSize: '16px', color: '#3E2723', fontWeight: '600' }}>{booking.guest_first_name} {booking.guest_last_name}</p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#8D6E63', marginBottom: '4px' }}>Email</p>
              <p style={{ fontSize: '16px', color: '#3E2723', fontWeight: '600' }}>{booking.guest_email}</p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#8D6E63', marginBottom: '4px' }}>Phone</p>
              <p style={{ fontSize: '16px', color: '#3E2723', fontWeight: '600' }}>{booking.guest_phone}</p>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', color: '#5D4037', marginBottom: '12px', borderBottom: '1px solid #D7CCC8', paddingBottom: '8px' }}>Tour Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <p style={{ fontSize: '12px', color: '#8D6E63', marginBottom: '4px' }}>Tour Name</p>
              <p style={{ fontSize: '16px', color: '#3E2723', fontWeight: '600' }}>{booking.tour_details?.name || 'N/A'}</p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#8D6E63', marginBottom: '4px' }}>Location</p>
              <p style={{ fontSize: '16px', color: '#3E2723', fontWeight: '600' }}>{booking.tour_details?.location || 'N/A'}</p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#8D6E63', marginBottom: '4px' }}>Booking Date</p>
              <p style={{ fontSize: '16px', color: '#3E2723', fontWeight: '600' }}>{booking.booking_date}</p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#8D6E63', marginBottom: '4px' }}>Number of Guests</p>
              <p style={{ fontSize: '16px', color: '#3E2723', fontWeight: '600' }}>{booking.number_of_people}</p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#8D6E63', marginBottom: '4px' }}>Price per Person</p>
              <p style={{ fontSize: '16px', color: '#3E2723', fontWeight: '600' }}>${booking.tour_details?.price || '0'}</p>
            </div>
            <div>
              <p style={{ fontSize: '12px', color: '#8D6E63', marginBottom: '4px' }}>Total Price</p>
              <p style={{ fontSize: '20px', color: '#8B5A2B', fontWeight: '700' }}>${booking.total_price}</p>
            </div>
          </div>
        </div>

        {showDeclineForm ? (
          <div style={{ background: '#FFEBEE', padding: '20px', borderRadius: '12px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', color: '#C62828', marginBottom: '12px' }}>Decline Booking</h3>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '14px', color: '#3E2723', marginBottom: '8px' }}>Reason</label>
              <select 
                value={declineReason} 
                onChange={(e) => setDeclineReason(e.target.value)}
                style={{ width: '100%', padding: '12px', border: '2px solid #D7CCC8', borderRadius: '8px' }}
              >
                <option value="maintenance">Under Maintenance</option>
                <option value="deadline_passed">Booking Deadline Passed</option>
                <option value="fully_booked">Fully Booked</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', color: '#3E2723', marginBottom: '8px' }}>Notes (Optional)</label>
              <textarea 
                value={declineNotes}
                onChange={(e) => setDeclineNotes(e.target.value)}
                placeholder="Add notes for the customer..."
                rows={2}
                style={{ width: '100%', padding: '12px', border: '2px solid #D7CCC8', borderRadius: '8px', fontFamily: 'inherit' }}
              />
            </div>
          </div>
        ) : null}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button 
            onClick={onClose}
            style={{ padding: '12px 24px', background: 'white', border: '2px solid #D7CCC8', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: '#5D4037' }}
          >
            Close
          </button>
          
          {booking.status === 'pending' && !showDeclineForm && (
            <>
              <button 
                onClick={() => onConfirm(booking.id)}
                disabled={actionLoading === booking.id}
                style={{ padding: '12px 24px', background: '#2E7D32', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: 'white' }}
              >
                {actionLoading === booking.id ? 'Processing...' : '✓ Approve'}
              </button>
              <button 
                onClick={() => setShowDeclineForm(true)}
                style={{ padding: '12px 24px', background: '#C62828', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: 'white' }}
              >
                ✗ Decline
              </button>
            </>
          )}

          {showDeclineForm && (
            <>
              <button 
                onClick={() => setShowDeclineForm(false)}
                style={{ padding: '12px 24px', background: 'white', border: '2px solid #D7CCC8', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: '#5D4037' }}
              >
                Cancel
              </button>
              <button 
                onClick={handleDecline}
                disabled={actionLoading === booking.id}
                style={{ padding: '12px 24px', background: '#C62828', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: 'white' }}
              >
                {actionLoading === booking.id ? 'Processing...' : 'Confirm Decline'}
              </button>
            </>
          )}

          {booking.status === 'declined' && (
            <button 
              onClick={() => {
                const restore = async () => {
                  try {
                    await hostAPI.restore(booking.id);
                    onClose();
                    window.location.reload();
                  } catch (error) {
                    alert('Failed to restore booking');
                  }
                };
                restore();
              }}
              style={{ padding: '12px 24px', background: '#8B5A2B', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: 'white' }}
            >
              ↺ Restore to Pending
            </button>
          )}

          {booking.status === 'confirmed' && (
            <button 
              onClick={async () => {
                if (window.confirm('Are you sure you want to cancel this booking?')) {
                  try {
                    await hostAPI.cancel(booking.id);
                    onClose();
                    window.location.reload();
                  } catch (error) {
                    alert('Failed to cancel booking');
                  }
                }
              }}
              style={{ padding: '12px 24px', background: '#C62828', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: 'white' }}
            >
              Cancel Booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const HostDashboardPage = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  // Ensure bookings is always an array
  const bookingsList = Array.isArray(bookings) ? bookings : [];
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const isHost = localStorage.getItem('host_auth');
    if (!isHost) {
      navigate('/host', { replace: true });
      return;
    }
    
    setIsCheckingAuth(false);
    
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const status = filter === 'all' ? null : filter;
        const response = await hostAPI.getBookings(status);
        const data = response.data;
        
        // Debug log
        console.log('API Response:', data);
        
        // Handle both array and paginated responses
        let bookingsArray = [];
        if (Array.isArray(data)) {
          bookingsArray = data;
        } else if (data && Array.isArray(data.results)) {
          bookingsArray = data.results;
        } else {
          console.error('Unexpected API response format:', data);
          bookingsArray = [];
        }
        
        setBookings(bookingsArray);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.response?.data?.error || 'Failed to load bookings');
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [filter]);

  const handleConfirm = async (bookingId) => {
    setActionLoading(bookingId);
    try {
      await hostAPI.confirm(bookingId);
      const response = await hostAPI.getBookings(filter === 'all' ? null : filter);
      const data = response.data;
      setBookings(Array.isArray(data) ? data : data.results || []);
    } catch (error) {
      alert('Failed to confirm booking');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDecline = async (bookingId, reason, notes) => {
    setActionLoading(bookingId);
    try {
      await hostAPI.decline(bookingId, reason, notes);
      setShowDeclineModal(false);
      const response = await hostAPI.getBookings(filter === 'all' ? null : filter);
      const data = response.data;
      setBookings(Array.isArray(data) ? data : data.results || []);
    } catch (error) {
      alert('Failed to decline booking');
    } finally {
      setActionLoading(null);
    }
  };

  const handleRestore = async (bookingId) => {
    setActionLoading(bookingId);
    try {
      await hostAPI.restore(bookingId);
      const response = await hostAPI.getBookings(filter === 'all' ? null : filter);
      const data = response.data;
      setBookings(Array.isArray(data) ? data : data.results || []);
    } catch (error) {
      alert('Failed to restore booking');
    } finally {
      setActionLoading(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('host_auth');
    localStorage.removeItem('host_name');
    navigate('/');
  };

  const openDeclineModal = (booking) => {
    setSelectedBooking(booking);
    setShowDeclineModal(true);
  };

  const openDetailModal = (booking) => {
    setSelectedBooking(booking);
    setShowDetailModal(true);
  };

  const getDeclineReasonLabel = (reason) => {
    const labels = {
      maintenance: 'Under Maintenance',
      deadline_passed: 'Deadline Passed',
      fully_booked: 'Fully Booked',
      other: 'Other',
    };
    return labels[reason] || reason;
  };

  const hostName = localStorage.getItem('host_name') || 'Admin';

  if (isCheckingAuth) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#FFF8F0' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '40px', height: '40px', border: '4px solid #D7CCC8', borderTopColor: '#8B5A2B', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }}></div>
          <p style={{ color: '#5D4037' }}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="host-dashboard-page" style={{ backgroundColor: '#FFF8F0', minHeight: 'calc(100vh - 200px)', padding: '32px' }}>
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid #D7CCC8' }}>
        <div>
          <h1 style={{ fontSize: '28px', color: '#3E2723', marginBottom: '4px' }}>Booking Management</h1>
          <p style={{ color: '#5D4037', fontSize: '14px' }}>Welcome, {hostName}</p>
        </div>
        <button className="btn-logout" onClick={handleLogout} style={{ padding: '12px 24px', background: 'white', border: '2px solid #C62828', color: '#C62828', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Logout</button>
      </div>

      <div className="dashboard-filters" style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
          style={{ padding: '10px 20px', background: filter === 'all' ? 'linear-gradient(135deg, #8B5A2B 0%, #D2691E 100%)' : 'white', border: '2px solid #D7CCC8', borderRadius: '12px', fontSize: '14px', fontWeight: '500', cursor: 'pointer', color: filter === 'all' ? 'white' : '#5D4037' }}
        >
          All Bookings
        </button>
        <button 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
          style={{ padding: '10px 20px', background: filter === 'pending' ? 'linear-gradient(135deg, #8B5A2B 0%, #D2691E 100%)' : 'white', border: '2px solid #D7CCC8', borderRadius: '12px', fontSize: '14px', fontWeight: '500', cursor: 'pointer', color: filter === 'pending' ? 'white' : '#5D4037' }}
        >
          Pending
        </button>
        <button 
          className={`filter-btn ${filter === 'confirmed' ? 'active' : ''}`}
          onClick={() => setFilter('confirmed')}
          style={{ padding: '10px 20px', background: filter === 'confirmed' ? 'linear-gradient(135deg, #8B5A2B 0%, #D2691E 100%)' : 'white', border: '2px solid #D7CCC8', borderRadius: '12px', fontSize: '14px', fontWeight: '500', cursor: 'pointer', color: filter === 'confirmed' ? 'white' : '#5D4037' }}
        >
          Confirmed
        </button>
        <button 
          className={`filter-btn ${filter === 'declined' ? 'active' : ''}`}
          onClick={() => setFilter('declined')}
          style={{ padding: '10px 20px', background: filter === 'declined' ? 'linear-gradient(135deg, #8B5A2B 0%, #D2691E 100%)' : 'white', border: '2px solid #D7CCC8', borderRadius: '12px', fontSize: '14px', fontWeight: '500', cursor: 'pointer', color: filter === 'declined' ? 'white' : '#5D4037' }}
        >
          Declined
        </button>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={fetchBookings}>Retry</button>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '20px', boxShadow: '0 4px 12px rgba(62, 39, 35, 0.15)' }}>
          <div style={{ width: '40px', height: '40px', border: '4px solid #D7CCC8', borderTopColor: '#8B5A2B', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 16px' }}></div>
          <p style={{ color: '#5D4037' }}>Loading bookings...</p>
        </div>
      ) : bookingsList.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '20px', boxShadow: '0 4px 12px rgba(62, 39, 35, 0.15)' }}>
          <p style={{ color: '#5D4037', fontSize: '16px' }}>No bookings found. Make a booking as a guest first!</p>
          <button onClick={() => navigate('/tours')} style={{ marginTop: '16px', padding: '12px 24px', background: 'linear-gradient(135deg, #8B5A2B 0%, #D2691E 100%)', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer' }}>Go to Tours</button>
        </div>
      ) : (
        <div className="bookings-table">
          <table>
            <thead>
              <tr>
                <th>Reference</th>
                <th>Guest Name</th>
                <th>Email</th>
                <th>Tour</th>
                <th>Date</th>
                <th>Guests</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
              <tbody>
                {bookingsList.map((booking) => (
                  <tr 
                    key={booking.id} 
                    onClick={() => openDetailModal(booking)}
                    style={{ cursor: 'pointer' }}
                  >
                  <td className="ref-cell">{booking.booking_reference}</td>
                  <td>{booking.guest_first_name} {booking.guest_last_name}</td>
                  <td>{booking.guest_email}</td>
                  <td>{booking.tour_details?.name || 'N/A'}</td>
                  <td>{booking.booking_date}</td>
                  <td>{booking.number_of_people}</td>
                  <td>${booking.total_price}</td>
                  <td>
                    <StatusBadge status={booking.status} />
                    {booking.decline_reason && (
                      <div className="decline-reason" title={getDeclineReasonLabel(booking.decline_reason)}>
                        ({getDeclineReasonLabel(booking.decline_reason)})
                      </div>
                    )}
                  </td>
                  <td className="actions-cell">
                    {booking.status === 'pending' && (
                      <>
                        <button 
                          className="btn-confirm"
                          onClick={() => handleConfirm(booking.id)}
                          disabled={actionLoading === booking.id}
                        >
                          {actionLoading === booking.id ? '...' : 'Confirm'}
                        </button>
                        <button 
                          className="btn-decline-action"
                          onClick={() => openDeclineModal(booking)}
                          disabled={actionLoading === booking.id}
                        >
                          Decline
                        </button>
                      </>
                    )}
                    {booking.status === 'declined' && (
                      <button 
                        className="btn-restore"
                        onClick={() => handleRestore(booking.id)}
                        disabled={actionLoading === booking.id}
                      >
                        Restore
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showDeclineModal && (
        <DeclineModal 
          booking={selectedBooking}
          onClose={() => setShowDeclineModal(false)}
          onDecline={handleDecline}
        />
      )}

      {showDetailModal && selectedBooking && (
        <BookingDetailModal 
          booking={selectedBooking}
          onClose={() => setShowDetailModal(false)}
          onConfirm={handleConfirm}
          onDecline={handleDecline}
          actionLoading={actionLoading}
        />
      )}
    </div>
  );
};
