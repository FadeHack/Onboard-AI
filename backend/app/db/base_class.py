# backend/app/db/base.py
from sqlalchemy.orm import DeclarativeBase

# Create a base class for all our SQLAlchemy models
class Base(DeclarativeBase):
    pass