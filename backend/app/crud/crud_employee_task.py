# backend/app/crud/crud_employee_task.py
from sqlalchemy.orm import Session
from app.models.employee_task import EmployeeTask
from app.models.workflow import Workflow
from sqlalchemy.orm import joinedload
from app.models.task import Task

def assign_workflow_to_employee(db: Session, *, employee_id: int, workflow_id: int):
    # Fetch the workflow and its tasks
    workflow = db.query(Workflow).filter(Workflow.id == workflow_id).first()
    if not workflow:
        return None # Or raise an exception

    # Create EmployeeTask entries for each task in the workflow
    employee_tasks = []
    for task in workflow.tasks:
        db_employee_task = EmployeeTask(
            employee_id=employee_id,
            task_id=task.id,
            is_completed=False
        )
        employee_tasks.append(db_employee_task)

    db.add_all(employee_tasks)
    db.commit()
    return employee_tasks

def get_employee_tasks(db: Session, *, employee_id: int):
    """
    Fetches all tasks assigned to a specific employee.
    """
    return (
        db.query(EmployeeTask)
        .filter(EmployeeTask.employee_id == employee_id)
        .options(joinedload(EmployeeTask.task))
        .all()
    )

def update_employee_task_status_by_name(
    db: Session, *, employee_id: int, task_name: str, is_completed: bool
) -> EmployeeTask | None:
    """
    Finds a task for an employee by its name and updates its completion status.
    Uses a case-insensitive search for the task name.
    """
    # Join EmployeeTask with Task to filter by task.name
    employee_task = (
        db.query(EmployeeTask)
        .join(Task)
        .filter(
            EmployeeTask.employee_id == employee_id,
            Task.name.ilike(f"%{task_name}%") # Case-insensitive partial match
        )
        .first()
    )

    if employee_task:
        employee_task.is_completed = is_completed
        db.commit()
        db.refresh(employee_task)
        return employee_task
    
    return None