# backend/app/crud/crud_task.py
from sqlalchemy.orm import Session
from app.models.task import Task
from app.schemas.task import TaskCreate

def create_workflow_task(db: Session, task: TaskCreate, workflow_id: int):
    db_task = Task(**task.model_dump(), workflow_id=workflow_id)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task