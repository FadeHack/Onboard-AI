# backend/app/api/v1/api.py
from fastapi import APIRouter

from app.api.v1.endpoints import workflows # Add other endpoints here later

api_router = APIRouter()

# Include the workflows router with a prefix and tags
# All routes in workflows.py will now be accessible under /api/v1/workflows
api_router.include_router(workflows.router, prefix="/workflows", tags=["Workflows"])

# You will add other routers here for auth, employees, etc.