
# Import required modules
from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy import update
from sqlalchemy.orm import Session

from app.models.event import Event
from app.models.booking import Booking


# Convert the current time to UTC without timezone information
def get_current_utc_time() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


# Book tickets for a specific event
def book_event(
    db: Session,
    user_id: int,
    event_id: int,
    tickets: int
) -> Booking:

    # Validate the requested ticket count
    if tickets < 1:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="At least one ticket must be booked."
        )

    event = db.query(Event).filter(
        Event.id == event_id
    ).first()

    if event is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Event not found."
        )

    # Prevent bookings for events that have already started
    if event.date_time <= get_current_utc_time():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Tickets cannot be booked for past events."
        )

    # Calculate the total price at the time of booking
    total_price = event.price * tickets

    try:
        # Reduce available seats only when enough seats exist
        seat_update = db.execute(
            update(Event)
            .where(
                Event.id == event_id,
                Event.seats_available >= tickets
            )
            .values(
                seats_available=Event.seats_available - tickets
            )
        )

        if seat_update.rowcount == 0:
            db.rollback()

            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Not enough seats are available."
            )

        # Create the booking record
        new_booking = Booking(
            user_id=user_id,
            event_id=event_id,
            ticket_count=tickets,
            total_price=total_price,
            status="confirmed"
        )

        db.add(new_booking)
        db.commit()
        db.refresh(new_booking)

        return new_booking

    except HTTPException:
        raise

    except Exception:
        db.rollback()
        raise


# Retrieve all bookings made by a specific user
def get_user_bookings(
    db: Session,
    user_id: int
) -> list[Booking]:

    return db.query(Booking).filter(
        Booking.user_id == user_id
    ).order_by(Booking.booking_date.desc()).all()


# Cancel a booking and restore the available seats
def cancel_booking(
    db: Session,
    booking_id: int,
    user_id: int
) -> Booking:

    booking = db.query(Booking).filter(
        Booking.id == booking_id
    ).first()

    if booking is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found."
        )

    # Ensure that only the booking owner can cancel it
    if booking.user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You cannot cancel another user's booking."
        )

    # Prevent cancellation of an already cancelled booking
    if booking.status == "cancelled":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This booking has already been cancelled."
        )

    event = db.query(Event).filter(
        Event.id == booking.event_id
    ).first()

    if event is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Associated event not found."
        )

    # Prevent cancellation after the event has started
    if event.date_time <= get_current_utc_time():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Bookings cannot be cancelled after the event starts."
        )

    try:
        # Mark the booking as cancelled
        booking.status = "cancelled"

        # Restore the seats to the event
        db.execute(
            update(Event)
            .where(Event.id == booking.event_id)
            .values(
                seats_available=(
                    Event.seats_available + booking.ticket_count
                )
            )
        )

        db.commit()
        db.refresh(booking)

        return booking

    except Exception:
        db.rollback()
        raise
