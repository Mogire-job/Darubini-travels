import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: !!localStorage.getItem('access_token'),
  loading: false,
  error: null,

  setUser: (user) => set({ user }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  login: (user, tokens) => {
    localStorage.setItem('access_token', tokens.access);
    localStorage.setItem('refresh_token', tokens.refresh);
    set({ user, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    set({ user: null, isAuthenticated: false });
  },

  clearError: () => set({ error: null }),
}));

export const useBookingStore = create((set, get) => ({
  bookings: [],
  selectedBooking: null,
  loading: false,
  error: null,

  setBookings: (bookings) => set({ bookings }),
  setSelectedBooking: (booking) => set({ selectedBooking: booking }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  addBooking: (booking) => {
    const bookings = get().bookings;
    set({ bookings: [...bookings, booking] });
  },

  updateBooking: (id, booking) => {
    const bookings = get().bookings.map((b) => (b.id === id ? booking : b));
    set({ bookings });
  },

  removeBooking: (id) => {
    const bookings = get().bookings.filter((b) => b.id !== id);
    set({ bookings });
  },
}));

export const useTourStore = create((set, get) => ({
  tours: [],
  selectedTour: null,
  loading: false,
  error: null,

  setTours: (tours) => set({ tours }),
  setSelectedTour: (tour) => set({ selectedTour: tour }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
