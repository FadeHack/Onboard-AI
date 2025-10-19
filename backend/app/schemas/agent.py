# backend/app/schemas/agent.py
from pydantic import BaseModel

class AgentQuery(BaseModel):
    """
    Schema for the request body sent to the agent endpoint.
    """
    query: str
    # We can add more context later, e.g., session_id, user_language, etc.

class AgentResponse(BaseModel):
    """
    Schema for the response body sent back from the agent.
    """
    response: str
    # We can add more structured data later, e.g., sources, suggested_actions, etc.