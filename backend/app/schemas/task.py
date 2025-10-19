# backend/app/schemas/task.py
from pydantic import BaseModel, ConfigDict

# Shared properties
class TaskBase(BaseModel):
    name: str
    description: str | None = None

# Properties to receive on task creation
class TaskCreate(TaskBase):
    pass

# Properties to receive on task update
class TaskUpdate(TaskBase):
    pass

# Properties shared by models stored in DB
class TaskInDBBase(TaskBase):
    id: int
    workflow_id: int
    model_config = ConfigDict(from_attributes=True)

# Properties to return to client
class Task(TaskInDBBase):
    pass