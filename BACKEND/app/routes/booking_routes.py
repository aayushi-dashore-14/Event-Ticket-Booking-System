
# Import required FastAPI modules
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.schemas.booking_schema import (
    BookingCreate,
    BookingResponse
)
from app.services.auth_service import get_current_user
from app.services.booking_service import (
    book_event,
    get_user_bookings,
    cancel_booking
)


# Create the booking router
router = APIRouter(
    prefix="/api",
    tags=["Bookings"]
)


# Book tickets for a specific event
@router.post(
    "/events/{event_id}/book",
    response_model=BookingResponse,
    status_code=status.HTTP_201_CREATED
)
def book_tickets(
    event_id: int,
    booking_data: BookingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return book_event(
        db,
        current_user.id,
        event_id,
        booking_data.tickets
    )


# Retrieve bookings belonging to the logged-in user
@router.get(
    "/bookings/me",
    response_model=list[BookingResponse]
)
def my_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_user_bookings(db, current_user.id)


# Cancel a booking owned by the logged-in user
@router.post(
    "/bookings/{booking_id}/cancel",
    response_model=BookingResponse
)
def cancel_user_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return cancel_booking(
        db,
        booking_id,
        current_user.id
    )
