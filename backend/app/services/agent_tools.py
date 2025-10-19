# backend/app/services/agent_tools.py
from langchain.tools import tool
from sqlalchemy.orm import Session
from app.crud import crud_employee_task
from app.models.employee import Employee

# --- Tool 1: Get Assigned Tasks ---
def get_my_assigned_tasks(employee_id: int) -> str:
    """
    Use this tool to get the list of onboarding tasks assigned to the current employee.
    Returns a formatted string listing the tasks and their completion status.
    Requires the employee_id as input.
    """
    # Note: LangChain tools can't easily use FastAPI dependencies.
    # We need to create a new DB session manually for the tool to use.
    from app.db.session import SessionLocal
    db: Session = SessionLocal()
    try:
        tasks = crud_employee_task.get_employee_tasks(db, employee_id=employee_id)
        if not tasks:
            return "You have no tasks assigned to you."

        task_list_str = "Here are your assigned tasks:\n"
        for et in tasks:
            status = "Completed" if et.is_completed else "Pending"
            task_list_str += f"- {et.task.name} (Status: {status})\n"
        return task_list_str
    finally:
        db.close()

# --- Tool 2: Get Personal Information ---
def get_my_personal_info(employee: Employee) -> str:
    """
    Use this tool to get personal information about the current employee,
    such as their full name, role, and start date.
    Requires the full employee object as context.
    """
    # This tool is simpler as it gets the context directly
    info = (
        f"Here is your information:\n"
        f"- Full Name: {employee.full_name}\n"
        f"- Email: {employee.email}\n"
        f"- Role: {employee.role}\n"
        f"- Start Date: {employee.start_date.strftime('%Y-%m-%d')}\n"
    )
    return info

# --- Tool 3: General Knowledge (A placeholder for a real search tool) ---
@tool
def general_knowledge_search(query: str) -> str:
    """
    Use this tool as a last resort to answer general questions that are not
    related to the employee's onboarding, tasks, or personal information.
    """
    return f"I am searching for information about '{query}'. (Note: This is a placeholder for a real web search tool)."