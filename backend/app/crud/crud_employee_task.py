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