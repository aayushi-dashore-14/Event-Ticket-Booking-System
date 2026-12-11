
# Import required Pydantic modules
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict


# Define the event creation request schema
class EventCreate(BaseModel):
    event_code: str = Field(min_length=2, max_length=50)
    name: str = Field(min_length=2, max_length=150)
    venue: str = Field(min_length=2, max_length=200)
    category: str = Field(min_length=2, max_length=100)
    date_time: datetime
    price: float = Field(ge=0)
    seats_available: int = Field(ge=0)


# Define the event update request schema
class EventUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=150)
    venue: str | None = Field(default=None, min_length=2, max_length=200)
    category: str | None = Field(default=None, min_length=2, max_length=100)
    date_time: datetime | None = None
    price: float | None = Field(default=None, ge=0)


# Define the additional seats request schema
class AddSeatsRequest(BaseModel):
    seats: int = Field(ge=1)


# Define the event response schema
class EventResponse(BaseModel):
    id: int
    event_code: str
    name: str
    venue: str
    category: str
    date_time: datetime
    price: float
    seats_available: int

    model_config = ConfigDict(from_attributes=True)
