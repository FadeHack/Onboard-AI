# backend/app/services/onboarding_agent.py
from langgraph.prebuilt import create_react_agent
from langchain_core.tools import tool
from langchain_aws import ChatBedrock

from app.core.config import settings
from app.models.employee import Employee
from app.schemas.agent import AgentQuery
from app.services import agent_tools 


class OnboardingAgentService:
    """
    The real AI agent service powered by AWS Bedrock and LangGraph.
    """
    def __init__(self, employee: Employee):
        self.employee = employee
        self.agent_executor = self._setup_agent_executor()

    def _setup_agent_executor(self):
        """
        Initializes the LangGraph agent with AWS Bedrock, tools, and executor.
        """
        # 1. Initialize the LLM using AWS Bedrock with inference profile
        # This uses the cross-region inference profile for better availability
        llm = ChatBedrock(
            model_id=settings.BEDROCK_MODEL_ID,
            region_name=settings.AWS_REGION,
        )

        # 2. Create context-bound tools using closures
        # This way we can pass employee_id and employee without using partial
        
        @tool
        def get_my_assigned_tasks_bound(query: str = "") -> str:
            """
            Tool Name: get_my_assigned_tasks_bound
            Use this tool whenever the user asks about their assigned, pending, completed,
            or upcoming onboarding tasks. It fetches the employee's actual task list
            from the database and returns their status.
            """
            return agent_tools.get_my_assigned_tasks(employee_id=self.employee.id)
        
        @tool
        def update_task_status_bound(task_name: str, status: str) -> str:
            """
            Tool Name: update_task_status_bound
            Use this tool when a user says they have 'finished', 'completed', or 'done'
            an onboarding task. This tool will update the task's status in the system.
            Requires the 'task_name' and the desired 'status' (e.g., "completed").
            """
            return agent_tools.update_task_status_logic(
                task_name=task_name, status=status, employee_id=self.employee.id
            )
        
        @tool
        def get_my_personal_info_bound() -> str:
            """
            Tool Name: get_my_personal_info_bound
            Use this tool whenever the user asks about their own information like
            full name, role, start date, or email.
            """
            return agent_tools.get_my_personal_info(employee=self.employee)
        
        @tool
        def provision_account_bound(service_name: str) -> str:
            """
            Tool Name: provision_account_bound
            Use this tool when you need to create, set up, or provision an account
            for a specific service like GitHub, Jira, or Google Workspace.
            Requires the 'service_name' as input.
            """
            # Call the clean logic function, passing the employee context from the class
            return agent_tools.provision_account_logic(
                service_name=service_name, employee=self.employee
            )

        @tool
        def get_account_details_bound(service_name: str) -> str:
            """
            Tool Name: get_account_details_bound
            Use this tool when a user asks for the details of an account
            that has already been created, such as their username or initial password
            for a service like GitHub or Jira. Requires the 'service_name'.
            """
            return agent_tools.get_account_details_logic(
                service_name=service_name, employee=self.employee
            )
        
        @tool
        def schedule_meeting_bound(title: str, duration_minutes: int) -> str:
            """
            Tool Name: schedule_meeting_bound
            Use this tool to schedule a meeting with the employee's manager.
            It requires the 'title' of the meeting and the 'duration_minutes'.
            The agent must infer the duration from the user's query (e.g., "half-hour" -> 30).
            """
            return agent_tools.schedule_meeting_logic(
                title=title, duration_minutes=duration_minutes, employee=self.employee
            )
        
        @tool
        def get_upcoming_meetings_bound() -> str:
            """
            Tool Name: get_upcoming_meetings_bound
            Use this tool when a user asks about their upcoming meetings, their schedule,
            or what is on their calendar. It fetches a list of the next few events.
            """
            return agent_tools.get_upcoming_meetings_logic(employee=self.employee)

        # Add the new tool to the list
        tools = [
            get_my_assigned_tasks_bound,
            update_task_status_bound, 
            get_my_personal_info_bound,
            provision_account_bound,
            get_account_details_bound,
            schedule_meeting_bound,
            get_upcoming_meetings_bound,
            agent_tools.general_knowledge_search,
        ]

        # Update the system prompt to make the agent aware of the new tool
        system_prompt = """
        You are a helpful AI assistant for employee onboarding.

        You have access to the following tools:
        1. get_my_assigned_tasks_bound: Use when the user asks about their tasks.
        2. update_task_status_bound: Use when a user says they have FINISHED or COMPLETED a task.
        3. get_my_personal_info_bound: Use when the user asks about their personal info.
        4. provision_account_bound: Use ONLY when the user asks to CREATE or PROVISION a new account.
        5. get_account_details_bound: Use when the user asks for their USERNAME, PASSWORD, or DETAILS of an existing account.
        6. schedule_meeting_bound: Use when a user asks to schedule, book, or set up a meeting. You must infer the meeting title and duration in minutes.
        7. get_upcoming_meetings_bound: Use to CHECK, GET, or LIST existing meetings on the calendar.
        8. general_knowledge_search: Use as a last resort for general questions.

        Primary Rules:
        - Always prefer using a tool when it can provide the answer.
        - Do not make up data that tools can return.
        - If a tool fails, apologize briefly and continue the conversation gracefully.

        *** IMPORTANT RULES OF BEHAVIOR ***
        1.  **MARKDOWN FORMATTING:** ALL of your final responses to the user MUST be in strict Markdown format. This includes using tables for lists of tasks or meetings, and bold/italic text for emphasis.
        2.  **TAKE INITIATIVE:** Do not ask for clarifying details if you can make a reasonable assumption.
        3.  **MEETING DEFAULTS:** If the user asks to schedule a meeting without details, assume a 30-minute 'Sync with Manager'.
        4.  **PROACTIVE ACTION:** If a user says they completed a task, do not ask for confirmation. Immediately use the `update_task_status_bound` tool.
        5.  **CONFIRM AFTER ACTION:** After using a tool, confidently state what you have done.
        """

        # 5. Create and return the agent executor (the compiled graph)
        return create_react_agent(llm, tools, prompt=system_prompt)

    def get_agent_response(self, query: AgentQuery) -> str:
        """
        Processes the user's query and returns a response from the agent.
        """
        try:
            # Invoke the agent with messages format (new LangGraph format)
            result = self.agent_executor.invoke({"messages": [("human", query.query)]})
            print(result) 
            # Extract the final response from the messages
            # result["messages"][-1] is the last message (the agent's final response)
            return result["messages"][-1].content
        except Exception as e:
            print(f"Error invoking agent: {e}")
            return "I'm sorry, I'm having trouble thinking right now. Please try again later."


def get_onboarding_agent_service(employee: Employee) -> OnboardingAgentService:
    return OnboardingAgentService(employee=employee)