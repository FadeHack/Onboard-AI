# backend/app/api/v1/api.py
from fastapi import APIRouter
from app.api.v1.endpoints import workflows, auth, employees, me, agent, tasks

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["Auth"])
api_router.include_router(me.router, prefix="/me", tags=["Me (Employee)"])
api_router.include_router(workflows.router, prefix="/workflows", tags=["Workflows (Admin)"])
api_router.include_router(employees.router, prefix="/employees", tags=["Employees (Admin)"])
api_router.include_router(agent.router, prefix="/agent", tags=["Agent (Employee)"]) 
api_router.include_router(tasks.router, prefix="/tasks", tags=["Tasks (Admin)"])