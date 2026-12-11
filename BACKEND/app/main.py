
# Import required FastAPI modules
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import database configuration
from app.database import Base, engine

# Import all database models
from app.models.user import User
from app.models.event import Event
from app.models.booking import Booking

# Import all API routers
from app.routes.auth_routes import router as auth_router
from app.routes.event_routes import router as event_router
from app.routes.booking_routes import router as booking_router


# Create all database tables
Base.metadata.create_all(bind=engine)


# Initialize the FastAPI application
app = FastAPI(
    title="Event Ticket Booking System",
    description="A RESTful API for managing events and ticket bookings.",
    version="1.0.0"
)


# Configure frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Register authentication routes
app.include_router(auth_router)

# Register event management routes
app.include_router(event_router)

# Register ticket booking routes
app.include_router(booking_router)


# Define the root endpoint
@app.get("/")
def home():
    return {
        "message": "Event Ticket Booking System API is running successfully."
    }
