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
        def get_my_personal_info_bound() -> str:
            """
            Tool Name: get_my_personal_info_bound
            Use this tool whenever the user asks about their own information like
            full name, role, start date, or email.
            """
            return agent_tools.get_my_personal_info(employee=self.employee)

        # 3. Define the tools list
        tools = [
            get_my_assigned_tasks_bound,
            get_my_personal_info_bound,
            agent_tools.general_knowledge_search,
        ]

        # 4. Create the agent with a system prompt
        system_prompt = """
        You are a helpful AI assistant for employee onboarding.

        You have access to the following tools:
        1. get_my_assigned_tasks_bound – use when the user asks about their pending, assigned, or completed tasks.
        2. get_my_personal_info_bound – use when the user asks about their personal info (name, role, start date, etc.).
        3. general_knowledge_search – use when the user asks about something unrelated to onboarding.

        Rules:
        - Always prefer using a tool when it can provide the answer.
        - Do not make up data that tools can return.
        - If a tool fails, apologize briefly and continue the conversation gracefully.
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