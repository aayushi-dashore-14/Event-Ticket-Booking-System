# Event Ticket Booking System

A full-stack web application that allows users to explore events, book tickets, manage their bookings, and cancel reservations. Administrators can manage events and control ticket availability.

## Tech Stack

**Frontend**
- React.js
- HTML5
- CSS3
- Tailwind CSS
- React Router
- Vite

**Backend**
- Python
- FastAPI
- SQLAlchemy
- JWT Authentication

**Database**
- SQLite

**Testing and Tools**
- Pytest
- HTTPX
- Git and GitHub
- VS Code

## Features

### User Features
- User registration and login.
- JWT-based authentication.
- View upcoming events.
- Search and filter events.
- Book multiple tickets.
- View personal booking history.
- Cancel bookings before the event starts.

### Admin Features
- Create new events.
- Update event details.
- Delete events.
- Add seats to existing events.
- Manage event information.

### Business Rules
- Each event has a unique event code.
- Ticket quantity must be at least one.
- Users cannot book more tickets than available seats.
- Past events cannot be booked.
- Booking stores ticket quantity and total price.
- Users can cancel only their own bookings.
- Cancelled bookings cannot be cancelled again.
- Cancelled tickets are returned to event seat availability.

## Project Structure

```text
Event-Ticket-Booking/
│
├── BACKEND/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── tests/
│   │   ├── database.py
│   │   └── main.py
│   ├── requirements.txt
│   └── test-report.txt
│
├── FRONTEND/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── prompts/
├── screenshots/
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10 or above
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/aayushi-dashore-14/Event-Ticket-Booking-System.git
cd Event-Ticket-Booking-System
```

### 2. Backend Setup

Open a terminal:

```bash
cd BACKEND
python -m venv venv
```

Install dependencies:

```bash
venv\Scripts\python.exe -m pip install -r requirements.txt
```

Start the backend server:

```bash
venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

The SQLite database is created automatically when the application starts.

### 3. Frontend Setup

Open another terminal:

```bash
cd FRONTEND
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

The frontend uses the backend URL configured in `FRONTEND/.env`.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |

### Events

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/events/` | Create an event (Admin) |
| GET | `/api/events/` | Get all events |
| GET | `/api/events/search` | Search events |
| GET | `/api/events/{id}` | Get event details |
| PUT | `/api/events/{id}` | Update an event (Admin) |
| DELETE | `/api/events/{id}` | Delete an event (Admin) |
| POST | `/api/events/{id}/add-seats` | Add seats (Admin) |
| POST | `/api/events/{id}/book` | Book tickets |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/bookings/me` | View my bookings |
| POST | `/api/bookings/{id}/cancel` | Cancel a booking |

Admin endpoints require an authenticated administrator account. A normal registered account has the user role by default. For local development, an administrator account must be configured separately.

## Running Tests

From the `BACKEND` directory:

```bash
venv\Scripts\python.exe -m pytest app/tests -v
```

### Current Test Results

- Total tests: 17
- Passed: 17
- Failed: 0

Tests cover authentication, event management, ticket booking, and booking cancellation.

The detailed test execution output is available in `BACKEND/test-report.txt`.

## Screenshots

### 1. Events Dashboard

![Events Dashboard](screenshots/events-list-clean.png)

### 2. Login Page

![Login Page](screenshots/login-page-clean.png)

### 3. Registration Page

![Registration Page](screenshots/register-page-clean.png)

### 4. My Bookings

![My Bookings](screenshots/my-bookings-clean.png)

### 5. Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard-clean.png)

### 6. Admin Event Management

![Admin Event Management](screenshots/admin-manage-events-clean.png)

## My AI Usage

ChatGPT was used as an AI development assistant throughout this project.

**How AI was used:**
- Understanding project requirements and planning the application structure.
- Getting guidance while implementing FastAPI APIs.
- Understanding React components and frontend integration.
- Debugging errors and resolving implementation issues.
- Writing and improving backend tests.
- Understanding database operations and authentication.

**My learning and reflection:**

I used AI as a learning and debugging assistant, not just as a code generator. I worked through the implementation step by step, ran the application, tested API endpoints, and fixed issues during development. This helped me understand how the frontend, backend, database, authentication, and booking functionality work together.

I also learned the importance of testing business rules, handling invalid requests, and maintaining available ticket counts correctly.

## Future Improvements

- Deploy the application to a cloud platform.
- Add email notifications for bookings.
- Improve automated test coverage.
- Add payment gateway integration.
