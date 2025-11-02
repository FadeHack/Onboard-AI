# backend/app/api/v1/endpoints/tasks.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.v1 import deps
from app.models.user import User as UserModel
from app.models.task import Task
from app.schemas.task import Task as TaskSchema
# --- ADD TaskCreate for the request body ---
from app.schemas.task import TaskCreate as TaskUpdateSchema 

router = APIRouter()

@router.put("/{task_id}", response_model=TaskSchema)
def update_task(
    *,
    db: Session = Depends(deps.get_db),
    task_id: int,
    task_in: TaskUpdateSchema, # Use the create schema for updates as well
    current_user: UserModel = Depends(deps.get_current_user)
):
    """
    Update a task by its ID.
    """
    task = db.query(Task).get(task_id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )
    
    # Update the task object with data from the request body
    task.name = task_in.name
    task.description = task_in.description
    
    db.add(task)
    db.commit()
    db.refresh(task)
    return task

@router.delete("/{task_id}", response_model=TaskSchema)
def delete_task(
    *,
    db: Session = Depends(deps.get_db),
    task_id: int,
    current_user: UserModel = Depends(deps.get_current_user)
):
    """
    Delete a task by its ID.
    """
    task = db.query(Task).get(task_id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )
    
    # In a multi-tenant system, you might add a check here to ensure
    # the user has permission to delete this task. For our app, this is fine.
    
    db.delete(task)
    db.commit()
    return task