# backend/app/api/v1/endpoints/employees.py
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from fastapi.security import OAuth2PasswordRequestForm
from app.schemas import token as token_schema
from app.core import security

from app.api.v1 import deps
from app.crud import crud_employee, crud_employee_task
from app.models import user as user_model
from app.schemas import employee as employee_schema

from app.tasks.email_tasks import send_welcome_email
import logging 

router = APIRouter()

@router.post("/", response_model=employee_schema.Employee, status_code=status.HTTP_201_CREATED)
def create_employee(
    *,
    db: Session = Depends(deps.get_db),
    employee_in: employee_schema.EmployeeCreate,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Create a new employee record and assign them a workflow.
    """
    employee = crud_employee.get_employee_by_email(db, email=employee_in.email)
    if employee:
        raise HTTPException(status_code=400, detail="The employee with this email already exists.")
    
    plain_password = employee_in.password
    
    # Create the employee first
    employee = crud_employee.create_employee(db=db, employee=employee_in)

    # Assign the workflow tasks to the new employee
    crud_employee_task.assign_workflow_to_employee(
        db=db, employee_id=employee.id, workflow_id=employee_in.workflow_id
    )
    
    try:
        print("Attempting to dispatch send_welcome_email task...")
        send_welcome_email.delay(
            employee_email=employee.email,
            employee_name=employee.full_name,
            temp_password=plain_password
        )
        print("Task dispatched successfully.")
    except Exception as e:
        # If there's any issue connecting to Redis, it will be caught here.
        print(f"!!! FAILED to dispatch task. Error: {e}")
        logging.exception("Celery dispatch error:")
    
    return employee

@router.get("/", response_model=List[employee_schema.Employee])
def read_employees(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Retrieve all employees.
    """
    employees = crud_employee.get_employees(db, skip=skip, limit=limit)
    return employees

@router.put("/{employee_id}", response_model=employee_schema.Employee)
def update_employee(
    *,
    db: Session = Depends(deps.get_db),
    employee_id: int,
    employee_in: employee_schema.EmployeeUpdate,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Update an employee record.
    """
    employee = crud_employee.get_employee(db=db, employee_id=employee_id)
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    employee = crud_employee.update_employee(db=db, db_obj=employee, obj_in=employee_in)
    return employee

@router.delete("/{employee_id}", response_model=employee_schema.Employee)
def delete_employee(
    *,
    db: Session = Depends(deps.get_db),
    employee_id: int,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Delete an employee record.
    """
    employee = crud_employee.get_employee(db=db, employee_id=employee_id)
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    employee = crud_employee.remove_employee(db=db, id=employee_id)
    return employee

@router.post("/login", response_model=token_schema.Token)
def login_employee(
    db: Session = Depends(deps.get_db),
    form_data: OAuth2PasswordRequestForm = Depends(),
):
    """
    Employee login to get an access token.
    """
    employee = crud_employee.get_employee_by_email(db, email=form_data.username)
    if not employee or not security.verify_password(form_data.password, employee.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    # The token subject is now the employee's ID
    access_token = security.create_access_token(subject=employee.id)
    return {
        "access_token": access_token,
        "token_type": "bearer",
    }