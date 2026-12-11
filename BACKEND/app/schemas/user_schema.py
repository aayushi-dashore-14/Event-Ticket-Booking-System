
# Import required Pydantic modules
from pydantic import BaseModel, EmailStr, Field, ConfigDict


# Define the user registration request schema
class UserRegister(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


# Define the user login request schema
class UserLogin(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


# Define the user response schema
class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str

    model_config = ConfigDict(from_attributes=True)


# Define the authentication response schema
class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse
