# DARUBINI TRAVELS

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
├── backend/          # Django REST API
├── frontend/         # React Vite app
├── .env              # Environment variables
├── .env.example      # Environment template
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## Quick Start

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Features

- User registration and authentication
- Tour listings with details
- Tour booking system
- User profile management
- Stripe payment integration

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tours/` | List all tours |
| GET | `/api/tours/{id}/` | Get tour details |
| POST | `/api/users/register/` | User registration |
| POST | `/api/users/login/` | User login |
| GET | `/api/users/profile/` | Get user profile |
| GET | `/api/bookings/` | List user bookings |
| POST | `/api/bookings/` | Create booking |
| POST | `/api/payments/initiate/` | Initiate payment |

## URLs

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000/api/
- Admin: http://localhost:8000/admin/
