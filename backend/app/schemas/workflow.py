# backend/app/schemas/workflow.py
from pydantic import BaseModel, ConfigDict
from typing import List
from .task import Task # We will create this schema next

# Shared properties
class WorkflowBase(BaseModel):
    name: str
    description: str | None = None

# Properties to receive on workflow creation
class WorkflowCreate(WorkflowBase):
    pass

# Properties to receive on workflow update
class WorkflowUpdate(WorkflowBase):
    pass

# Properties shared by models stored in DB
class WorkflowInDBBase(WorkflowBase):
    id: int
    is_active: bool
    model_config = ConfigDict(from_attributes=True)

# Properties to return to client
class Workflow(WorkflowInDBBase):
    tasks: List[Task] = []