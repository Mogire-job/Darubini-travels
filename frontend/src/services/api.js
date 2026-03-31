// API client for backend communication
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add JWT token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token refresh on 401
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Try to refresh token
      const refreshToken = localStorage.getItem('refresh_token');
      if (refreshToken) {
        try {
          const response = await axios.post(`${API_BASE_URL}/users/login/`, {
            refresh: refreshToken
          });
          localStorage.setItem('access_token', response.data.access);
          return apiClient(error.config);
        } catch (refreshError) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => apiClient.post('/users/register/', data),
  login: (email, password) => apiClient.post('/users/login/', { email, password }),
  getProfile: () => apiClient.get('/users/profile/'),
  updateProfile: (data) => apiClient.put('/users/profile/', data),
};

// Tours API
export const toursAPI = {
  list: (page = 1) => apiClient.get(`/tours/?page=${page}`),
  get: (id) => apiClient.get(`/tours/${id}/`),
  create: (data) => apiClient.post('/tours/', data),
  update: (id, data) => apiClient.put(`/tours/${id}/`, data),
  delete: (id) => apiClient.delete(`/tours/${id}/`),
};

// Bookings API
export const bookingsAPI = {
  list: () => apiClient.get('/bookings/'),
  get: (id) => apiClient.get(`/bookings/${id}/`),
  create: (data) => apiClient.post('/bookings/', data),
  update: (id, data) => apiClient.put(`/bookings/${id}/`, data),
  cancel: (id) => apiClient.post(`/bookings/${id}/cancel/`),
  delete: (id) => apiClient.delete(`/bookings/${id}/`),
};

// Payments API
export const paymentsAPI = {
  initiate: (bookingId) => apiClient.post('/payments/initiate/', { booking_id: bookingId }),
  confirm: (paymentIntentId) => apiClient.post('/payments/confirm/', { payment_intent_id: paymentIntentId }),
};

export default apiClient;
