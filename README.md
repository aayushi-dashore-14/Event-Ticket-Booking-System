# Event Ticket Booking System

A full-stack Event Ticket Booking System developed as part of the Incubyte TDD Kata assessment. The application allows users to register, log in, explore upcoming events, book tickets, and manage their bookings. Admin users can manage events and available seats.

## Features

### User Features
- User registration and login.
- JWT-based authentication.
- Browse upcoming events.
- Search and filter events.
- Book multiple tickets for an event.
- View personal booking history.
- Cancel bookings before the event starts.
- Automatic seat availability updates.

### Admin Features
- Add new events.
- Update event details.
- Delete events.
- Add seats to existing events.
- Manage event information through the admin dashboard.

### Business Rules
- Event codes must be unique.
- Ticket quantity must be at least one.
- Users cannot book more tickets than available seats.
- Past events cannot be booked.
- Users can only cancel their own bookings.
- A booking cannot be cancelled more than once.
- Cancelled tickets are returned to the available seat count.

## Technology Stack

**Backend**
- Python
- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication
- Pytest

**Frontend**
- React
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- React Router

**Tools**
- Visual Studio Code
- Git and GitHub
- Postman
- Swagger UI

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
│   └── requirements.txt
│
├── FRONTEND/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── prompts/
├── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/aayushi-dashore-14/Event-Ticket-Booking-System.git
cd Event-Ticket-Booking-System
```

### 2. Backend Setup

Open a terminal in the project root:

```powershell
cd BACKEND
python -m venv venv
```

Install the required dependencies:

```powershell
.\venv\Scripts\python.exe -m pip install -r requirements.txt
```

Start the backend server:

```powershell
.\venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

Swagger API Documentation:

`http://127.0.0.1:8000/docs`

The SQLite database is created automatically when the application starts.

### 3. Frontend Setup

Open another terminal in the project root:

```powershell
cd FRONTEND
npm install
```

Start the frontend:

```powershell
npm run dev
```

Frontend URL:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | User login |
| GET | `/api/events/` | Get events |
| GET | `/api/events/search` | Search events |
| POST | `/api/events/` | Create event (Admin) |
| PUT | `/api/events/{id}` | Update event (Admin) |
| DELETE | `/api/events/{id}` | Delete event (Admin) |
| POST | `/api/events/{id}/book` | Book tickets |
| POST | `/api/events/{id}/add-seats` | Add seats (Admin) |
| GET | `/api/bookings/me` | View my bookings |
| POST | `/api/bookings/{id}/cancel` | Cancel booking |

## Testing

Backend tests are written using Pytest.

Run the test suite from the `BACKEND` directory:

```powershell
.\venv\Scripts\python.exe -m pytest app/tests -v
```

**Latest test result:** 17 tests passed.

## Application Screenshots

### Events Dashboard
![Events Dashboard](screenshots/events-list-clean.png)

### Login Page
![Login Page](screenshots/login-page-clean.png)

### Registration Page
![Registration Page](screenshots/register-page-clean.png)

### My Bookings
![My Bookings](screenshots/my-bookings-clean.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard-clean.png)

### Admin Event Management
![Admin Event Management](screenshots/admin-manage-events-clean.png)

## My AI Usage

### AI Tool Used
ChatGPT (OpenAI).

### How I Used AI
I used ChatGPT as an assistant during the development of this project for:

- Understanding the assessment requirements and planning the project structure.
- Discussing backend API design and FastAPI implementation.
- Getting help with React components and frontend integration.
- Understanding database models and JWT authentication.
- Writing and debugging backend test cases.
- Identifying and fixing errors during development.
- Preparing project documentation and setup instructions.

### My Reflection
Using AI helped me understand unfamiliar concepts, solve errors, and make progress during development. It was useful for learning and exploring different implementation approaches. I also ran the application, executed the backend tests, and checked the main application features locally. This experience helped me understand how AI can support software development while still requiring testing and verification of the generated code.

## Future Improvements

- Add more comprehensive automated test coverage.
- Improve event filtering with date and price range options.
- Add online payment integration.
- Deploy the application to a cloud platform.

## Author

**Aayushi Dashore**

GitHub: [aayushi-dashore-14](https://github.com/aayushi-dashore-14)
