
# Import required Pydantic modules
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict


# Define the ticket booking request schema
class BookingCreate(BaseModel):
    tickets: int = Field(ge=1)


# Define the booking response schema
class BookingResponse(BaseModel):
    id: int
    user_id: int
    event_id: int
    ticket_count: int
    total_price: float
    booking_date: datetime
    status: str

    model_config = ConfigDict(from_attributes=True)
