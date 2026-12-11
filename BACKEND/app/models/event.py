
# Import required SQLAlchemy modules
from sqlalchemy import Column, Integer, String, Float, DateTime, CheckConstraint
from app.database import Base


# Define the Event database model
class Event(Base):
    __tablename__ = "events"

    # Ensure event prices and available seats are valid
    __table_args__ = (
        CheckConstraint("price >= 0", name="check_event_price"),
        CheckConstraint("seats_available >= 0", name="check_available_seats"),
    )

    # Define event table columns
    id = Column(Integer, primary_key=True, index=True)
    event_code = Column(String(50), unique=True, index=True, nullable=False)
    name = Column(String(150), nullable=False)
    venue = Column(String(200), nullable=False)
    category = Column(String(100), nullable=False)
    date_time = Column(DateTime, nullable=False)
    price = Column(Float, nullable=False)
    seats_available = Column(Integer, nullable=False)
