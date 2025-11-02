# backend/app/schemas/employee.py
from pydantic import BaseModel, EmailStr, ConfigDict
from datetime import date

class EmployeeBase(BaseModel):
    full_name: str
    email: EmailStr
    role: str | None = None
    start_date: date | None = None
    manager_name: str | None = None 
    manager_email: EmailStr | None = None 

class EmployeeCreate(EmployeeBase):
    password: str
    workflow_id: int

class EmployeeUpdate(EmployeeBase):
    pass

class Employee(EmployeeBase):
    id: int
    model_config = ConfigDict(from_attributes=True)