
# Import required modules
from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.event import Event
from app.models.booking import Booking
from app.schemas.event_schema import EventCreate, EventUpdate


# Convert timezone-aware dates to UTC before storing them
def normalize_event_datetime(value: datetime) -> datetime:
    if value.tzinfo is not None:
        return value.astimezone(timezone.utc).replace(tzinfo=None)

    return value


# Create a new event
def create_event(db: Session, event_data: EventCreate) -> Event:

    existing_event = db.query(Event).filter(
        Event.event_code == event_data.event_code
    ).first()

    if existing_event:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An event with this event code already exists."
        )

    event_details = event_data.model_dump()
    event_details["date_time"] = normalize_event_datetime(
        event_details["date_time"]
    )

    new_event = Event(**event_details)

    db.add(new_event)
    db.commit()
    db.refresh(new_event)

    return new_event


# Retrieve all events in chronological order
def get_events(db: Session) -> list[Event]:
    return db.query(Event).order_by(Event.date_time.asc()).all()


# Search events by name, category, venue, or event code
def search_events(
    db: Session,
    query: str | None = None,
    category: str | None = None
) -> list[Event]:

    events_query = db.query(Event)

    if query:
        search_term = f"%{query.strip()}%"

        events_query = events_query.filter(
            Event.name.ilike(search_term)
            | Event.venue.ilike(search_term)
            | Event.event_code.ilike(search_term)
        )

    if category:
        events_query = events_query.filter(
            Event.category.ilike(category.strip())
        )

    return events_query.order_by(Event.date_time.asc()).all()


# Retrieve a specific event by its ID
def get_event_by_id(db: Session, event_id: int) -> Event:

    event = db.query(Event).filter(
        Event.id == event_id
    ).first()

    if event is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found."
        )

    return event


# Update the details of an existing event
def update_event(
    db: Session,
    event_id: int,
    event_data: EventUpdate
) -> Event:

    event = get_event_by_id(db, event_id)

    update_details = event_data.model_dump(exclude_unset=True)

    for field, value in update_details.items():
        if field == "date_time" and value is not None:
            value = normalize_event_datetime(value)

        if value is not None:
            setattr(event, field, value)

    db.commit()
    db.refresh(event)

    return event


# Delete an event only when it has no booking records
def delete_event(db: Session, event_id: int) -> None:

    event = get_event_by_id(db, event_id)

    existing_booking = db.query(Booking).filter(
        Booking.event_id == event_id
    ).first()

    if existing_booking:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An event with booking records cannot be deleted."
        )

    db.delete(event)
    db.commit()


# Add additional seats to an existing event
def add_event_seats(
    db: Session,
    event_id: int,
    additional_seats: int
) -> Event:

    if additional_seats < 1:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="At least one additional seat is required."
        )

    event = get_event_by_id(db, event_id)

    event.seats_available += additional_seats

    db.commit()
    db.refresh(event)

    return event
