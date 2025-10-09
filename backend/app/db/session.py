# backend/app/db/session.py
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.config import settings

# Create the SQLAlchemy engine using the database URL from our settings
engine = create_engine(settings.DATABASE_URL, pool_pre_ping=True)

# Create a session factory. This will be used to create new session objects.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)