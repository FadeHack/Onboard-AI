# backend/app/api/v1/endpoints/agent.py
from fastapi import APIRouter, Depends

from app.api.v1 import deps
from app.models.employee import Employee
from app.schemas import agent as agent_schema
from app.services.onboarding_agent import get_onboarding_agent_service, OnboardingAgentService

router = APIRouter()

@router.post("/invoke", response_model=agent_schema.AgentResponse)
def invoke_agent(
    *,
    agent_query: agent_schema.AgentQuery,
    current_employee: Employee = Depends(deps.get_current_employee),
):
    """
    Invoke the onboarding AI agent with a query.
    
    This endpoint is protected and can only be accessed by an authenticated employee.
    """
    # Get an instance of our agent service, initialized with the current employee's context
    agent_service = get_onboarding_agent_service(employee=current_employee)
    
    # Get the response from the service
    response_text = agent_service.get_agent_response(query=agent_query)
    
    # Return the response conforming to the AgentResponse schema
    return {"response": response_text}