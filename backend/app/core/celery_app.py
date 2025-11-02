# backend/app/core/celery_app.py
from celery import Celery
from app.core.config import settings

# Instantiate the Celery app
celery_app = Celery(
    "worker",
    # These broker and backend settings are read from our centralized config
    broker=settings.CELERY_BROKER_URL,
    backend=settings.CELERY_RESULT_BACKEND,
    # This explicitly tells Celery what modules to scan for tasks
    include=["app.tasks.email_tasks"]
)

# Apply the rest of the configuration directly to the app instance
celery_app.conf.update(
    task_routes={
        "app.tasks.*": "main-queue",
    },
    task_track_started=True,
)