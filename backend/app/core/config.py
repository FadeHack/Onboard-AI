# backend/app/core/config.py
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    """
    Pydantic model for application settings.
    It automatically reads environment variables.
    """
    # Database
    DATABASE_URL: str
    
    # JWT/Auth
    SECRET_KEY: str
    ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int
    
    # AWS Bedrock Configuration
    # AWS_ACCESS_KEY_ID: str
    # AWS_SECRET_ACCESS_KEY: str
    # AWS_SESSION_TOKEN: str
    AWS_REGION: str = "us-east-2"
    BEDROCK_MODEL_ID: str = "us.anthropic.claude-3-7-sonnet-20250219-v1:0"

    SMTP_HOST: str
    SMTP_PORT: int
    SMTP_USER: str
    SMTP_PASSWORD: str
    EMAILS_FROM_EMAIL: str

    CELERY_BROKER_URL: str
    CELERY_RESULT_BACKEND: str

    class Config:
        # This tells Pydantic to read variables from a .env file
        env_file = ".env"

# Create a single, reusable instance of the settings
settings = Settings()