# backend/app/crud/crud_user.py
from sqlalchemy.orm import Session

from app.core.security import get_password_hash
from app.models.user import User
from app.schemas.user import UserCreate

def get_user_by_email(db: Session, *, email: str) -> User | None:
    """
    Fetches a user from the database by their email.
    """
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, *, user_in: UserCreate) -> User:
    """
    Creates a new user in the database.
    """
    # Create a new SQLAlchemy User model instance
    db_user = User(
        email=user_in.email,
        hashed_password=get_password_hash(user_in.password),
    )
    # Add the instance to the session and commit to the database
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user