# backend/app/api/v1/endpoints/workflows.py
from fastapi import APIRouter

router = APIRouter()

@router.get("/test", status_code=200)
def test_workflows():
    """
    Test endpoint to confirm the workflows router is working.
    """
    return {"message": "Workflows router is working!"}