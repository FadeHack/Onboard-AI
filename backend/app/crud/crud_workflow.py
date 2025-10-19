# backend/app/crud/crud_workflow.py
from sqlalchemy.orm import Session
from app.models.workflow import Workflow
from app.schemas.workflow import WorkflowCreate, WorkflowUpdate

def get_workflow(db: Session, workflow_id: int):
    return db.query(Workflow).filter(Workflow.id == workflow_id).first()

def get_workflows(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Workflow).offset(skip).limit(limit).all()

def create_workflow(db: Session, workflow: WorkflowCreate):
    db_workflow = Workflow(**workflow.model_dump())
    db.add(db_workflow)
    db.commit()
    db.refresh(db_workflow)
    return db_workflow

def update_workflow(db: Session, *, db_obj: Workflow, obj_in: WorkflowUpdate) -> Workflow:
    """
    Update a workflow.
    """
    # Convert the Pydantic model to a dict
    update_data = obj_in.model_dump(exclude_unset=True)
    # Update the SQLAlchemy object's attributes
    for field in update_data:
        setattr(db_obj, field, update_data[field])
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj

def remove_workflow(db: Session, *, id: int) -> Workflow:
    """
    Delete a workflow.
    """
    obj = db.query(Workflow).get(id)
    db.delete(obj)
    db.commit()
    return obj