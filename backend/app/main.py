# backend/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.api import api_router
from app.core.config import settings

from app.tasks import email_tasks


# Create the main FastAPI application instance
app = FastAPI(title="OnboardAI")

# Add CORS middleware to allow cross-origin requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development, allow all origins. Be more specific in production.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the main API router
# All routes from api_router will be available under /api/v1
app.include_router(api_router, prefix="/api/v1")

# A simple root endpoint to confirm the app is running
@app.get("/")
def read_root():
    return {"message": "Welcome to OnboardAI API"}