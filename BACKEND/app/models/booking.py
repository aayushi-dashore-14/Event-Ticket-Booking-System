
# Import required SQLAlchemy modules
from sqlalchemy import (
    Column, Integer, Float, String, DateTime,
    ForeignKey, CheckConstraint
)
from sqlalchemy.sql import func

from app.database import Base


# Define the Booking database model
class Booking(Base):
    __tablename__ = "bookings"

    # Ensure every booking has at least one ticket
    __table_args__ = (
        CheckConstraint("ticket_count >= 1", name="check_ticket_count"),
    )

    # Define booking table columns
    id = Column(Integer, primary_key=True, index=True)

    # Link the booking to its user and event
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False, index=True)

    # Store booking details
    ticket_count = Column(Integer, nullable=False)
    total_price = Column(Float, nullable=False)

    # Store the booking date and time
    booking_date = Column(DateTime, server_default=func.now(), nullable=False)

    # Track the booking status
    status = Column(String(20), default="confirmed", nullable=False)
