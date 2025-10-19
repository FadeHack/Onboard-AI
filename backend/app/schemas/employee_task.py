# backend/app/schemas/employee_task.py
from pydantic import BaseModel, ConfigDict

class EmployeeTask(BaseModel):
    id: int
    task_name: str
    task_description: str | None
    is_completed: bool
    model_config = ConfigDict(from_attributes=True)