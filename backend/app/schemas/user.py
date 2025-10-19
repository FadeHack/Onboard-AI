# backend/app/schemas/user.py
from pydantic import BaseModel, EmailStr
from pydantic.config import ConfigDict

# Shared properties
class UserBase(BaseModel):
    email: EmailStr

# Properties to receive via API on creation
class UserCreate(UserBase):
    password: str

# Properties to return to client
class User(UserBase):
    id: int
    is_active: bool
    # This tells Pydantic to read the data even if it is not a dict,
    # but an ORM model (or any other arbitrary object with attributes).
    model_config = ConfigDict(from_attributes=True)