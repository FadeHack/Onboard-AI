# backend/app/services/agent_tools.py
import time
import random
import string

from langchain.tools import tool
from sqlalchemy.orm import Session
from app.crud import crud_employee_task
from app.models.employee import Employee
from app.crud import crud_provisioned_account
from app.models.provisioned_account import AccountStatus

import os.path
import datetime as dt
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build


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
        print("tasks are ", tasks)
        if not tasks:
            return "You have no tasks assigned to you."

        markdown_table = "| Task Name | Status |\n| --- | --- |\n"
        for et in tasks:
            status = "✅ Completed" if et.is_completed else "⏳ Pending"
            markdown_table += f"| {et.task.name} | {status} |\n"
        
        return f"Here are your assigned tasks:\n\n{markdown_table}"
    finally:
        db.close()

def update_task_status_logic(task_name: str, status: str, employee_id: int) -> str:
    """
    Performs the core logic for updating an employee's task status.
    """
    from app.db.session import SessionLocal
    db: Session = SessionLocal()

    try:
        # For this prototype, we'll only handle the "completed" status.
        if "complete" not in status.lower():
            return "I can only mark tasks as 'completed'. Please confirm if you want to complete the task."

        updated_task = crud_employee_task.update_employee_task_status_by_name(
            db, employee_id=employee_id, task_name=task_name, is_completed=True
        )

        if updated_task:
            return f"Success! I have marked the task '{updated_task.task.name}' as completed."
        else:
            return f"I couldn't find a pending task with the name '{task_name}'. Could you please check the name and try again?"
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
        f"* **Full Name:** {employee.full_name}\n"
        f"* **Email:** {employee.email}\n"
        f"* **Role:** {employee.role}\n"
        f"* **Start Date:** {employee.start_date.strftime('%Y-%m-%d')}\n"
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



def provision_account_logic(service_name: str, employee: Employee) -> str:
    """
    Performs the core logic for provisioning a user account on an external service.
    This function checks if an account already exists before attempting to create one.
    It is NOT a tool itself but is called by the tool defined in the agent service.
    """
    supported_services = ["github", "jira", "slack", "google workspace"]
    service_name_lower = service_name.lower()
    
    if service_name_lower not in supported_services:
        return f"Error: Account provisioning for '{service_name}' is not supported in this prototype."

    # A new DB session is created for each tool call to ensure thread safety.
    from app.db.session import SessionLocal
    db: Session = SessionLocal()

    try:
        # --- CHECK FOR EXISTING ACCOUNT FIRST ---
        existing_account = crud_provisioned_account.get_account_by_service(
            db, employee_id=employee.id, service_name=service_name_lower
        )
        
        if existing_account and existing_account.status == AccountStatus.PROVISIONED:
            return (
                f"You already have a {existing_account.service_name.capitalize()} account. "
                f"Your username is '{existing_account.username}'. "
                "If you've forgotten your password, please use the standard recovery process for that service."
            )
        # --- END OF CHECK ---

        # 1. Create the initial PENDING record in the database
        # This is useful for tracking attempts even if they fail.
        account_record = crud_provisioned_account.create_initial_account_record(
            db, employee_id=employee.id, service_name=service_name_lower
        )

        # --- Simulation Logic ---
        print(f"SIMULATING: Provisioning '{service_name_lower}' account for {employee.full_name}...")
        
        # Generate a plausible username from the employee's email
        username = employee.email.split('@')[0]
        
        # Generate a random temporary password
        temp_password = ''.join(random.choices(string.ascii_letters + string.digits, k=12))

        # Simulate a network delay to make the action feel real
        time.sleep(2)

        # In a real-world scenario, this is where you would have the API call
        # and could check for specific failure conditions. For the demo, we assume success.
        
        # 2. Update the record to PROVISIONED with the generated credentials
        crud_provisioned_account.update_account_as_provisioned(
            db, account_id=account_record.id, username=username, temp_password=temp_password
        )
        
        print(f"SIMULATION SUCCESS: Account for '{service_name_lower}' provisioned.")
        
        return (
            f"Successfully provisioned a {service_name.capitalize()} account for {employee.full_name}. "
            f"The username is '{username}' and the temporary password is '{temp_password}'. "
            "Please instruct the user to change their password upon first login."
        )
    except Exception as e:
        print(f"SIMULATION FAILED: Error during provisioning of '{service_name_lower}'. Error: {e}")
        # 3. If anything goes wrong, update the record to FAILED
        # We check if 'account_record' was created before trying to update it
        if 'account_record' in locals() and account_record:
            crud_provisioned_account.update_account_as_failed(db, account_id=account_record.id)
        return f"An unexpected error occurred while trying to provision the {service_name.capitalize()} account."
    finally:
        # Ensure the database session is always closed, even if errors occur.
        db.close()

def get_account_details_logic(service_name: str, employee: Employee) -> str:
    """
    Performs the core logic for fetching details of an existing provisioned account.
    """
    from app.db.session import SessionLocal
    db: Session = SessionLocal()

    try:
        account = crud_provisioned_account.get_account_by_service(
            db, employee_id=employee.id, service_name=service_name
        )

        if not account or account.status != AccountStatus.PROVISIONED:
            return (
                f"I couldn't find any details for a {service_name} account for you. "
                "Would you like me to try and create one?"
            )
        
        return (
            f"Here are the details for your {account.service_name} account:\n"
            f"- Username: {account.username}\n"
            f"- Initial Password: {account.initial_password}\n"
            "Please remember to change your password if you haven't already."
        )
    finally:
        db.close()

def schedule_meeting_logic(
    title: str,
    duration_minutes: int,
    employee: Employee
) -> str:
    """
    Performs the core logic for scheduling a meeting in Google Calendar.
    """
    if not employee.manager_email:
        return "I can't schedule the meeting because your manager's email is not set in your profile."

    SCOPES = ["https://www.googleapis.com/auth/calendar.events"]
    creds = None
    
    # The paths are relative to the /app directory inside the container
    TOKEN_PATH = "gcp_creds/token.json"
    CREDS_PATH = "gcp_creds/credentials.json"

    # The file token.json stores the user's access and refresh tokens.
    if os.path.exists(TOKEN_PATH):
        creds = Credentials.from_authorized_user_file(TOKEN_PATH, SCOPES)
    
    # If there are no (valid) credentials available, let the user log in.
    # This block is mainly for the first run, the refresh logic handles subsequent runs.
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            try:
                creds.refresh(Request())
            except Exception as e:
                return f"Error refreshing Google Auth token: {e}. You may need to re-authorize."
        else:
            # This part should ideally not be hit in production. It's a fallback.
            return "Error: Google API credentials are not valid. Please re-authorize the application."

    try:
        service = build("calendar", "v3", credentials=creds)

        now = dt.datetime.utcnow()
        start_time = now + dt.timedelta(hours=1) # Schedule for 1 hour from now
        end_time = start_time + dt.timedelta(minutes=duration_minutes)

        event = {
            "summary": title,
            "description": f"Introductory meeting for {employee.full_name}.",
            "start": {
                "dateTime": start_time.isoformat() + "Z", # 'Z' indicates UTC
                "timeZone": "UTC",
            },
            "end": {
                "dateTime": end_time.isoformat() + "Z",
                "timeZone": "UTC",
            },
            "attendees": [
                {"email": employee.email},
                {"email": employee.manager_email},
            ],
            "reminders": {
                "useDefault": True,
            },
        }

        event = service.events().insert(calendarId="primary", body=event).execute()
        
        return f"Success! I've scheduled the meeting '{title}' for you with your manager. Please check your calendar for the invite. Link: {event.get('htmlLink')}"

    except Exception as e:
        print(f"An error occurred with Google Calendar API: {e}")
        return "I'm sorry, an error occurred while trying to schedule the meeting."
    
# --- Tool Logic: Get Upcoming Meetings ---
def get_upcoming_meetings_logic(employee: Employee) -> str:
    """
    Performs the core logic for fetching upcoming events from Google Calendar.
    """
    SCOPES = ["https://www.googleapis.com/auth/calendar.events"] # Read-only is sufficient
    creds = None
    TOKEN_PATH = "gcp_creds/token.json"
    
    if os.path.exists(TOKEN_PATH):
        # We reuse the same token.json, but specify the read-only scope.
        creds = Credentials.from_authorized_user_file(TOKEN_PATH, SCOPES)
    
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            try:
                creds.refresh(Request())
            except Exception as e:
                return f"Error refreshing Google Auth token: {e}."
        else:
            return "Error: Google API credentials are not valid. Please re-authorize."

    try:
        service = build("calendar", "v3", credentials=creds)

        # Call the Calendar API
        now = dt.datetime.utcnow().isoformat() + "Z"  # 'Z' indicates UTC
        events_result = (
            service.events()
            .list(
                calendarId="primary",
                timeMin=now,
                maxResults=10, # Get the next 10 events
                singleEvents=True,
                orderBy="startTime",
            )
            .execute()
        )
        events = events_result.get("items", [])

        if not events:
            return "You have no upcoming meetings on your calendar."

        # Format the output string
        markdown_table = "| Meeting | Time |\n| --- | --- |\n"
        for event in events:
            start = event["start"].get("dateTime", event["start"].get("date"))
            try:
                start_dt = dt.datetime.fromisoformat(start)
                formatted_time = start_dt.strftime("%b %d at %I:%M %p")
            except ValueError:
                formatted_time = start
            markdown_table += f"| {event['summary']} | {formatted_time} |\n"
        
        return f"Here are your upcoming meetings:\n\n{markdown_table}"

    except Exception as e:
        print(f"An error occurred with Google Calendar API: {e}")
        return "I'm sorry, an error occurred while trying to check your calendar."