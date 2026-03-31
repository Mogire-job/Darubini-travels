# DARUBINI TOURS

A full-stack web application for tour booking and management.

## Technology Stack

- **Frontend**: React + Vite
- **Backend**: Django + Django REST Framework
- **Database**: SQLite
- **Authentication**: JWT Tokens
- **Payment**: Stripe

## Project Structure

```
darubini-tours/
├── backend/          # Django project
├── frontend/         # React Vite project
├── docs/             # Documentation
└── README.md         # This file
```

## Development Setup

### Backend Setup

1. Navigate to `backend/` directory
2. Create virtual environment: `python -m venv venv`
3. Activate: `venv\Scripts\activate` (Windows) or `source venv/bin/activate` (macOS/Linux)
4. Install dependencies: `pip install -r requirements.txt`
5. Run migrations: `python manage.py migrate`
6. Create superuser: `python manage.py createsuperuser`
7. Start server: `python manage.py runserver`

Backend will run on: `http://localhost:8000`

### Frontend Setup

1. Navigate to `frontend/` directory
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

Frontend will run on: `http://localhost:5173`

## Features

- User registration and authentication
- Tour listings with details
- Tour booking system
- User profile management
- Stripe payment integration

## API Endpoints

- `GET /api/tours/` - List all tours
- `GET /api/tours/{id}/` - Get tour details
- `POST /api/users/register/` - User registration
- `POST /api/users/login/` - User login
- `GET /api/bookings/` - Get user's bookings
- `POST /api/bookings/` - Create booking
- `POST /api/payments/initiate/` - Initiate payment

## Contributing

Please follow the development setup instructions above.

## License

MIT
