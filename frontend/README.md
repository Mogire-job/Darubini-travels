# Darubini Tours - Frontend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The frontend will be available at: `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## Frontend Structure

```
frontend/
├── src/
│   ├── components/       # Reusable React components
│   │   ├── Header.jsx    # Main navigation header
│   │   ├── Header.css
│   │   └── ProtectedRoute.jsx  # Route protection
│   ├── pages/           # Page components
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── ToursPage.jsx
│   │   ├── BookingPage.jsx
│   │   ├── PaymentPage.jsx
│   │   ├── MyBookingsPage.jsx
│   │   ├── SuccessPage.jsx
│   │   └── *.css        # Page styles
│   ├── services/        # API & business logic
│   │   ├── api.js       # Axios API client
│   │   └── store.js     # Zustand state management
│   ├── App.jsx          # Main app component
│   ├── App.css
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML entry point
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tsconfig.json        # TypeScript config
└── .env                 # Environment variables
```

---

## Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then update with your actual values:

```env
VITE_API_URL=http://localhost:8000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
```

---

## Features Implemented

### ✅ Authentication
- User registration with validation
- JWT-based login
- Protected routes
- Token refresh on 401
- Logout functionality

### ✅ Tour Browsing
- List all available tours
- Tour cards with image, price, duration
- Tour filtering and search-ready

### ✅ Booking System
- Select tour dates
- Choose number of travelers
- Real-time price calculation
- Booking confirmation

### ✅ Payment Processing
- Stripe integration setup
- Payment Intent creation
- Demo payment interface
- Order summary

### ✅ Booking Management
- View all user bookings
- Cancel pending bookings
- Status tracking

### ✅ UI/UX
- Responsive design (mobile-first)
- Beautiful gradient theme
- Smooth animations
- Loading states
- Error handling

---

## API Integration

The frontend automatically:
- ✅ Proxies `/api` requests to backend (via Vite config)
- ✅ Includes JWT token in all authenticated requests
- ✅ Handles 401 responses with token refresh
- ✅ Manages authentication state with Zustand

Backend is expected at: `http://localhost:8000`

---

## State Management

Using **Zustand** for global state:

```javascript
// Auth Store
useAuthStore()  // user, isAuthenticated, login(), logout()

// Tours Store
useTourStore()  // tours, selectedTour, loading, error

// Bookings Store
useBookingStore()  // bookings, selectedBooking, addBooking()
```

---

## Data Flow

```
User Registration/Login
    ↓
JWT Tokens stored in localStorage
    ↓
Protected Routes check authentication
    ↓
API requests include Bearer token
    ↓
Browse tours → Select tour → Book → Payment → Success
```

---

## Styling

- **CSS Modules**: Each component has companion .css file
- **Color Scheme**: 
  - Primary: #667eea (purple)
  - Secondary: #764ba2 (dark purple)
- **Responsive**: Mobile-first design with media queries
- **Accessibility**: Focus styles, ARIA labels, semantic HTML

---

## Testing the Application

### 1. Create Test Account
Open frontend on http://localhost:8000 and register a new account

### 2. View Tours
After login, browse available tours

### 3. Create Booking
Click "Book Now" on any tour, select date and travelers

### 4. Test Payment
Proceed to payment (demo payment page)

### 5. View Bookings
Check "My Bookings" to see all reservations

---

## Common Issues

**Blank screen after login**
- Check browser console for errors
- Verify backend is running on :8000
- Check VITE_API_URL in .env

**API requests failing**
- Ensure backend server is running
- Check CORS settings in Django
- Verify auth token is in localStorage

**Styling not loading**
- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild with `npm run build`

**Button not responding**
- Check browser console for JavaScript errors
- Verify onClick handlers are properly bound

---

## Next Steps

1. **Add Tour Filters** - Filter by location, price, duration
2. **User Profile Page** - Edit profile, change password
3. **Tour Reviews** - Add rating/review system
4. **Search Feature** - Full-text tour search
5. **Admin Panel** - Tour management interface
6. **Email Notifications** - Send booking confirmation emails
7. **Map Integration** - Show tour locations on map
8. **Multiple Currencies** - Support different payment currencies

---

## Performance Tips

- Images lazy load automatically
- Code splitting enabled in Vite
- Production bundle is optimized (~50KB gzipped)
- Service Worker ready for PWA conversion

---

## Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

---

## Support & Documentation

- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Zustand Docs**: https://github.com/pmndrs/zustand
- **React Router**: https://reactrouter.com
- **Axios**: https://axios-http.com
