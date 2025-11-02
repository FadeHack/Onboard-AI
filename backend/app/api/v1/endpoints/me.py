# backend/app/api/v1/endpoints/me.py
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.api.v1 import deps
from app.models.employee import Employee
from app.models.employee_task import EmployeeTask
from app.schemas import employee_task as employee_task_schema
from app.models.task import Task 

router = APIRouter()

@router.get("/tasks", response_model=List[employee_task_schema.EmployeeTask])
def read_my_tasks(
    db: Session = Depends(deps.get_db),
    current_employee: Employee = Depends(deps.get_current_employee)
):
    """
    Retrieve the current employee's up-to-date task list.
    This dynamically merges the assigned workflow's tasks with the employee's progress.
    """
    if not current_employee.workflow_id:
        return []

    # 1. Get all tasks that are part of the employee's assigned workflow (the template).
    workflow_tasks = db.query(Task).filter(Task.workflow_id == current_employee.workflow_id).all()

    # 2. Get all of this employee's progress records from employee_tasks.
    # Use a dictionary for fast lookups (O(1) complexity).
    employee_progress = {
        et.task_id: et
        for et in db.query(EmployeeTask).filter(EmployeeTask.employee_id == current_employee.id).all()
    }

    # 3. Merge the two lists.
    final_task_list = []
    for task in workflow_tasks:
        progress = employee_progress.get(task.id)
        
        # If a progress record exists, use its status.
        # If not, it's a new task added to the workflow, so it's 'pending' by default.
        is_completed = progress.is_completed if progress else False
        
        # The 'id' here should be a unique identifier for the frontend.
        # Using the actual task.id is better than a progress record ID that might not exist.
        final_task_list.append(
            employee_task_schema.EmployeeTask(
                id=task.id, # Using the task's ID for consistency
                task_name=task.name,
                task_description=task.description,
                is_completed=is_completed
            )
        )
        
    return final_task_list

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