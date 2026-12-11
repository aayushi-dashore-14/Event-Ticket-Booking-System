
# Import required SQLAlchemy modules
from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database import Base


# Define the User database model
class User(Base):
    __tablename__ = "users"

    # Define user table columns
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)

    # Assign the user role by default
    role = Column(String(20), default="user", nullable=False)

    # Store the user registration date and time
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
