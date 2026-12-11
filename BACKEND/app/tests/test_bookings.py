
# Import date and time modules
from datetime import datetime, timedelta, timezone

# Import database models and password hashing function
from app.models.user import User
from app.services.auth_service import hash_password


# Create an administrator account
def create_admin(db_session):
    admin = User(
        name="Admin User",
        email="admin@example.com",
        hashed_password=hash_password("Admin@123"),
        role="admin"
    )

    db_session.add(admin)
    db_session.commit()


# Register a normal user and return the access token
def create_user_and_get_token(client):
    client.post(
        "/api/auth/register",
        json={
            "name": "Test User",
            "email": "test@example.com",
            "password": "Test@123"
        }
    )

    response = client.post(
        "/api/auth/login",
        json={
            "email": "test@example.com",
            "password": "Test@123"
        }
    )

    return response.json()["access_token"]


# Create an event and return its ID
def create_test_event(client, db_session, seats=10):
    create_admin(db_session)

    login_response = client.post(
        "/api/auth/login",
        json={
            "email": "admin@example.com",
            "password": "Admin@123"
        }
    )

    admin_token = login_response.json()["access_token"]

    future_date = datetime.now(timezone.utc) + timedelta(days=30)

    response = client.post(
        "/api/events/",
        json={
            "event_code": "EVT101",
            "name": "Music Concert",
            "venue": "Indore Auditorium",
            "category": "Music",
            "date_time": future_date.isoformat(),
            "price": 500,
            "seats_available": seats
        },
        headers={"Authorization": f"Bearer {admin_token}"}
    )

    return response.json()["id"]


# Test booking tickets successfully
def test_book_tickets(client, db_session):
    event_id = create_test_event(client, db_session)
    user_token = create_user_and_get_token(client)

    response = client.post(
        f"/api/events/{event_id}/book",
        json={"tickets": 2},
        headers={"Authorization": f"Bearer {user_token}"}
    )

    assert response.status_code == 201
    assert response.json()["ticket_count"] == 2
    assert response.json()["total_price"] == 1000


# Test booking more tickets than available seats
def test_booking_more_than_available_seats(client, db_session):
    event_id = create_test_event(client, db_session, seats=2)
    user_token = create_user_and_get_token(client)

    response = client.post(
        f"/api/events/{event_id}/book",
        json={"tickets": 3},
        headers={"Authorization": f"Bearer {user_token}"}
    )

    assert response.status_code == 400

    event_response = client.get("/api/events/")
    assert event_response.json()[0]["seats_available"] == 2


# Test that users can view their own bookings
def test_get_my_bookings(client, db_session):
    event_id = create_test_event(client, db_session)
    user_token = create_user_and_get_token(client)

    client.post(
        f"/api/events/{event_id}/book",
        json={"tickets": 2},
        headers={"Authorization": f"Bearer {user_token}"}
    )

    response = client.get(
        "/api/bookings/me",
        headers={"Authorization": f"Bearer {user_token}"}
    )

    assert response.status_code == 200
    assert len(response.json()) == 1


# Test cancelling a booking and restoring seats
def test_cancel_booking(client, db_session):
    event_id = create_test_event(client, db_session)
    user_token = create_user_and_get_token(client)

    booking_response = client.post(
        f"/api/events/{event_id}/book",
        json={"tickets": 2},
        headers={"Authorization": f"Bearer {user_token}"}
    )

    booking_id = booking_response.json()["id"]

    response = client.post(
        f"/api/bookings/{booking_id}/cancel",
        headers={"Authorization": f"Bearer {user_token}"}
    )

    assert response.status_code == 200
    assert response.json()["status"] == "cancelled"

    event_response = client.get("/api/events/")
    assert event_response.json()[0]["seats_available"] == 10


# Test preventing a user from cancelling another user's booking
def test_user_cannot_cancel_another_users_booking(client, db_session):
    event_id = create_test_event(client, db_session)
    first_user_token = create_user_and_get_token(client)

    booking_response = client.post(
        f"/api/events/{event_id}/book",
        json={"tickets": 1},
        headers={"Authorization": f"Bearer {first_user_token}"}
    )

    booking_id = booking_response.json()["id"]

    client.post(
        "/api/auth/register",
        json={
            "name": "Second User",
            "email": "second@example.com",
            "password": "Second@123"
        }
    )

    login_response = client.post(
        "/api/auth/login",
        json={
            "email": "second@example.com",
            "password": "Second@123"
        }
    )

    second_user_token = login_response.json()["access_token"]

    response = client.post(
        f"/api/bookings/{booking_id}/cancel",
        headers={"Authorization": f"Bearer {second_user_token}"}
    )

    assert response.status_code == 403


# Test preventing a booking from being cancelled twice
def test_cancel_booking_twice(client, db_session):
    event_id = create_test_event(client, db_session)
    user_token = create_user_and_get_token(client)

    booking_response = client.post(
        f"/api/events/{event_id}/book",
        json={"tickets": 1},
        headers={"Authorization": f"Bearer {user_token}"}
    )

    booking_id = booking_response.json()["id"]

    client.post(
        f"/api/bookings/{booking_id}/cancel",
        headers={"Authorization": f"Bearer {user_token}"}
    )

    response = client.post(
        f"/api/bookings/{booking_id}/cancel",
        headers={"Authorization": f"Bearer {user_token}"}
    )

    assert response.status_code == 400
