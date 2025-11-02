# backend/app/crud/crud_employee.py
from sqlalchemy.orm import Session
from app.models.employee import Employee
from app.schemas.employee import EmployeeCreate, EmployeeUpdate
from app.core.security import get_password_hash

def get_employee(db: Session, employee_id: int):
    return db.query(Employee).filter(Employee.id == employee_id).first()

def get_employee_by_email(db: Session, email: str):
    return db.query(Employee).filter(Employee.email == email).first()

def get_employees(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Employee).offset(skip).limit(limit).all()

def create_employee(db: Session, employee: EmployeeCreate) -> Employee:
    # Create a dictionary from the input schema
    employee_data = employee.model_dump()
    password = employee_data.pop("password")
    employee_data["hashed_password"] = get_password_hash(password)

    # The employee_data dictionary now correctly contains the workflow_id
    db_employee = Employee(**employee_data)
    
    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)
    return db_employee

def update_employee(db: Session, *, db_obj: Employee, obj_in: EmployeeUpdate) -> Employee:
    """
    Update an employee.
    """
    update_data = obj_in.model_dump(exclude_unset=True)
    for field in update_data:
        setattr(db_obj, field, update_data[field])
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def remove_employee(db: Session, *, id: int) -> Employee:
    """
    Delete an employee.
    """
    obj = db.query(Employee).get(id)
    db.delete(obj)
    db.commit()
    return obj