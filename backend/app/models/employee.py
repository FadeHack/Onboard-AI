# backend/app/models/employee.py
from sqlalchemy import Column, Integer, String, Date
from sqlalchemy.orm import relationship
from app.db.base_class import Base

class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=True) # Nullable for now
    role = Column(String)
    start_date = Column(Date)
    employee_tasks = relationship("EmployeeTask", back_populates="employee", cascade="all, delete-orphan")