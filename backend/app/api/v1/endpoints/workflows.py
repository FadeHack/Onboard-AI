# backend/app/api/v1/endpoints/workflows.py
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.v1 import deps
from app.crud import crud_workflow, crud_task
from app.models import user as user_model
from app.schemas import workflow as workflow_schema
from app.schemas import task as task_schema

router = APIRouter()

@router.post("/", response_model=workflow_schema.Workflow, status_code=status.HTTP_201_CREATED)
def create_workflow(
    *,
    db: Session = Depends(deps.get_db),
    workflow_in: workflow_schema.WorkflowCreate,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Create a new workflow. Only accessible by authenticated admin users.
    """
    workflow = crud_workflow.create_workflow(db=db, workflow=workflow_in)
    return workflow

@router.get("/", response_model=List[workflow_schema.Workflow])
def read_workflows(
    db: Session = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Retrieve all workflows.
    """
    workflows = crud_workflow.get_workflows(db, skip=skip, limit=limit)
    return workflows

@router.get("/{workflow_id}", response_model=workflow_schema.Workflow)
def read_workflow(
    *,
    db: Session = Depends(deps.get_db),
    workflow_id: int,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Get a specific workflow by ID.
    """
    workflow = crud_workflow.get_workflow(db=db, workflow_id=workflow_id)
    if not workflow:
        raise HTTPException(status_code=404, detail="Workflow not found")
    return workflow

@router.post("/{workflow_id}/tasks/", response_model=task_schema.Task)
def create_task_for_workflow(
    *,
    db: Session = Depends(deps.get_db),
    workflow_id: int,
    task_in: task_schema.TaskCreate,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Create a task within a specific workflow.
    """
    workflow = crud_workflow.get_workflow(db=db, workflow_id=workflow_id)
    if not workflow:
        raise HTTPException(status_code=404, detail="Workflow not found")
    task = crud_task.create_workflow_task(db=db, task=task_in, workflow_id=workflow_id)
    return task

@router.put("/{workflow_id}", response_model=workflow_schema.Workflow)
def update_workflow(
    *,
    db: Session = Depends(deps.get_db),
    workflow_id: int,
    workflow_in: workflow_schema.WorkflowUpdate,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Update a workflow.
    """
    workflow = crud_workflow.get_workflow(db=db, workflow_id=workflow_id)
    if not workflow:
        raise HTTPException(status_code=404, detail="Workflow not found")
    workflow = crud_workflow.update_workflow(db=db, db_obj=workflow, obj_in=workflow_in)
    return workflow

@router.delete("/{workflow_id}", response_model=workflow_schema.Workflow)
def delete_workflow(
    *,
    db: Session = Depends(deps.get_db),
    workflow_id: int,
    current_user: user_model.User = Depends(deps.get_current_user)
):
    """
    Delete a workflow. This will also delete all tasks associated with it.
    """
    workflow = crud_workflow.get_workflow(db=db, workflow_id=workflow_id)
    if not workflow:
        raise HTTPException(status_code=404, detail="Workflow not found")
    workflow = crud_workflow.remove_workflow(db=db, id=workflow_id)
    return workflow