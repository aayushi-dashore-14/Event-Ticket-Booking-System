
# Test user registration and authentication
def test_user_registration(client):
    response = client.post(
        "/api/auth/register",
        json={
            "name": "Test User",
            "email": "test@example.com",
            "password": "Test@123"
        }
    )

    assert response.status_code == 201
    assert response.json()["email"] == "test@example.com"
    assert "hashed_password" not in response.json()


# Test registration with an already registered email
def test_duplicate_registration(client):
    user_data = {
        "name": "Test User",
        "email": "test@example.com",
        "password": "Test@123"
    }

    client.post("/api/auth/register", json=user_data)

    response = client.post(
        "/api/auth/register",
        json=user_data
    )

    assert response.status_code == 409


# Test successful user login
def test_user_login(client):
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

    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"


# Test login with an incorrect password
def test_login_with_wrong_password(client):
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
            "password": "Wrong@123"
        }
    )

    assert response.status_code == 401
