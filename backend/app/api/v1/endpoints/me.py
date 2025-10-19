# backend/app/api/v1/endpoints/me.py
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.api.v1 import deps
from app.models.employee import Employee
from app.models.employee_task import EmployeeTask
from app.schemas import employee_task as employee_task_schema

router = APIRouter()

@router.get("/tasks", response_model=List[employee_task_schema.EmployeeTask])
def read_my_tasks(
    db: Session = Depends(deps.get_db),
    current_employee: Employee = Depends(deps.get_current_employee)
):
    """
    Retrieve the current employee's assigned tasks.
    """
    # Query EmployeeTask, and join with the underlying Task to get its name/description
    employee_tasks = (
        db.query(EmployeeTask)
        .join(EmployeeTask.task)
        .filter(EmployeeTask.employee_id == current_employee.id)
        .options(joinedload(EmployeeTask.task))
        .all()
    )

    # Manually construct the response to match the schema
    response = [
        employee_task_schema.EmployeeTask(
            id=et.id,
            task_name=et.task.name,
            task_description=et.task.description,
            is_completed=et.is_completed
        ) for et in employee_tasks
    ]
    return response

@router.post("/tasks/{employee_task_id}/complete", response_model=employee_task_schema.EmployeeTask)
def complete_my_task(
    *,
    db: Session = Depends(deps.get_db),
    employee_task_id: int,
    current_employee: Employee = Depends(deps.get_current_employee)
):
    """
    Mark one of the current employee's tasks as complete.
    """
    employee_task = db.query(EmployeeTask).filter(
        EmployeeTask.id == employee_task_id,
        EmployeeTask.employee_id == current_employee.id
    ).first()

    if not employee_task:
        raise HTTPException(status_code=404, detail="Task not found or you do not have permission to access it.")

    employee_task.is_completed = True
    db.add(employee_task)
    db.commit()
    db.refresh(employee_task)
    
    # Manually construct the response
    return employee_task_schema.EmployeeTask(
        id=employee_task.id,
        task_name=employee_task.task.name,
        task_description=employee_task.task.description,
        is_completed=employee_task.is_completed
    )