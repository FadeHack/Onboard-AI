# backend/app/models/employee.py
from sqlalchemy import Column, Integer, String, Date
from app.db.base_class import Base

class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    role = Column(String)
    start_date = Column(Date)