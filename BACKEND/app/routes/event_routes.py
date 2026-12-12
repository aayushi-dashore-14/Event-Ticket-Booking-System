
# Import required FastAPI modules
from datetime import date

from fastapi import APIRouter, Depends, status, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.schemas.event_schema import (
    EventCreate,
    EventUpdate,
    EventResponse,
    AddSeatsRequest
)
from app.services.event_service import (
    create_event,
    get_events,
    get_event_by_id,
    search_events,
    update_event,
    delete_event,
    add_event_seats
)
from app.services.auth_service import get_admin_user


# Create the event router
router = APIRouter(
    prefix="/api/events",
    tags=["Events"]
)


# Create a new event (Admin only)
@router.post(
    "/",
    response_model=EventResponse,
    status_code=status.HTTP_201_CREATED
)
def create_new_event(
    event_data: EventCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    return create_event(db, event_data)


# Search events using text, category, date range, and price range
@router.get("/search", response_model=list[EventResponse])
def search_event_list(
    query: str | None = None,
    category: str | None = None,
    date_from: date | None = None,
    date_to: date | None = None,
    min_price: float | None = Query(default=None, ge=0),
    max_price: float | None = Query(default=None, ge=0),
    db: Session = Depends(get_db)
):
    return search_events(
        db,
        query,
        category,
        date_from,
        date_to,
        min_price,
        max_price
    )


# Retrieve all events
@router.get("/", response_model=list[EventResponse])
def list_events(db: Session = Depends(get_db)):
    return get_events(db)


# Retrieve a specific event
@router.get("/{event_id}", response_model=EventResponse)
def retrieve_event(
    event_id: int,
    db: Session = Depends(get_db)
):
    return get_event_by_id(db, event_id)


# Update an event (Admin only)
@router.put("/{event_id}", response_model=EventResponse)
def edit_event(
    event_id: int,
    event_data: EventUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    return update_event(db, event_id, event_data)


# Delete an event (Admin only)
@router.delete("/{event_id}")
def remove_event(
    event_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    delete_event(db, event_id)

    return {
        "message": "Event deleted successfully."
    }


# Add additional seats to an event (Admin only)
@router.post("/{event_id}/add-seats", response_model=EventResponse)
def add_seats(
    event_id: int,
    seat_data: AddSeatsRequest,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    return add_event_seats(db, event_id, seat_data.seats)
