
# Import required SQLAlchemy modules
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Define the SQLite database connection URL
DATABASE_URL = "sqlite:///./event_booking.db"

# Create the database engine
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

# Create a session factory for database operations
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Create a base class for all database models
Base = declarative_base()


# Provide a database session to API endpoints
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        # Close the database session after use
        db.close()
