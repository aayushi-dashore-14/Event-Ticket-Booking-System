
# Import date and time modules
from datetime import datetime, timedelta, timezone

# Import the User model and password hashing function
from app.models.user import User
from app.services.auth_service import hash_password


# Create an administrator account for testing
def create_admin(db_session):
    admin = User(
        name="Admin User",
        email="admin@example.com",
        hashed_password=hash_password("Admin@123"),
        role="admin"
    )

    db_session.add(admin)
    db_session.commit()


# Generate valid event details
def get_event_data():
    future_date = datetime.now(timezone.utc) + timedelta(days=30)

    return {
        "event_code": "EVT101",
        "name": "Music Concert",
        "venue": "Indore Auditorium",
        "category": "Music",
        "date_time": future_date.isoformat(),
        "price": 500,
        "seats_available": 100
    }


# Log in as administrator and return the access token
def get_admin_token(client, db_session):
    create_admin(db_session)

    response = client.post(
        "/api/auth/login",
        json={
            "email": "admin@example.com",
            "password": "Admin@123"
        }
    )

    return response.json()["access_token"]


# Test event creation by an administrator
def test_create_event(client, db_session):
    token = get_admin_token(client, db_session)

    response = client.post(
        "/api/events/",
        json=get_event_data(),
        headers={"Authorization": f"Bearer {token}"}
    )

    assert response.status_code == 201
    assert response.json()["name"] == "Music Concert"
    assert response.json()["seats_available"] == 100


# Test that a normal user cannot create an event
def test_normal_user_cannot_create_event(client):
    client.post(
        "/api/auth/register",
        json={
            "name": "Normal User",
            "email": "user@example.com",
            "password": "User@123"
        }
    )

    login_response = client.post(
        "/api/auth/login",
        json={
            "email": "user@example.com",
            "password": "User@123"
        }
    )

    token = login_response.json()["access_token"]

    response = client.post(
        "/api/events/",
        json=get_event_data(),
        headers={"Authorization": f"Bearer {token}"}
    )

    assert response.status_code == 403


# Test retrieving all events
def test_get_events(client, db_session):
    token = get_admin_token(client, db_session)

    client.post(
        "/api/events/",
        json=get_event_data(),
        headers={"Authorization": f"Bearer {token}"}
    )

    response = client.get("/api/events/")

    assert response.status_code == 200
    assert len(response.json()) == 1


# Test searching events by name
def test_search_events(client, db_session):
    token = get_admin_token(client, db_session)

    client.post(
        "/api/events/",
        json=get_event_data(),
        headers={"Authorization": f"Bearer {token}"}
    )

    response = client.get(
        "/api/events/search",
        params={"query": "Music"}
    )

    assert response.status_code == 200
    assert len(response.json()) == 1


# Test updating an event
def test_update_event(client, db_session):
    token = get_admin_token(client, db_session)

    create_response = client.post(
        "/api/events/",
        json=get_event_data(),
        headers={"Authorization": f"Bearer {token}"}
    )

    event_id = create_response.json()["id"]

    response = client.put(
        f"/api/events/{event_id}",
        json={"name": "Updated Concert"},
        headers={"Authorization": f"Bearer {token}"}
    )

    assert response.status_code == 200
    assert response.json()["name"] == "Updated Concert"


# Test adding more seats to an event
def test_add_event_seats(client, db_session):
    token = get_admin_token(client, db_session)

    create_response = client.post(
        "/api/events/",
        json=get_event_data(),
        headers={"Authorization": f"Bearer {token}"}
    )

    event_id = create_response.json()["id"]

    response = client.post(
        f"/api/events/{event_id}/add-seats",
        json={"seats": 50},
        headers={"Authorization": f"Bearer {token}"}
    )

    assert response.status_code == 200
    assert response.json()["seats_available"] == 150


# Test deleting an event without bookings
def test_delete_event(client, db_session):
    token = get_admin_token(client, db_session)

    create_response = client.post(
        "/api/events/",
        json=get_event_data(),
        headers={"Authorization": f"Bearer {token}"}
    )

    event_id = create_response.json()["id"]

    response = client.delete(
        f"/api/events/{event_id}",
        headers={"Authorization": f"Bearer {token}"}
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Event deleted successfully."
