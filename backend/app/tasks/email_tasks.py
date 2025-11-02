# backend/app/tasks/email_tasks.py
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from app.core.celery_app import celery_app
from app.core.config import settings

# IMPORTANT: Add SMTP settings to your .env and config.py
# For testing, you can use a service like Mailtrap.io or a Gmail App Password.
# settings.SMTP_HOST, settings.SMTP_PORT, settings.SMTP_USER, settings.SMTP_PASSWORD, settings.EMAILS_FROM_EMAIL

@celery_app.task(acks_late=True)
def send_welcome_email(employee_email: str, employee_name: str, temp_password: str):
    """
    Asynchronous task to send a welcome email to a new employee.
    """
    message = MIMEMultipart("alternative")
    message["Subject"] = "Welcome to OnboardAI! Your Onboarding Journey Begins."
    message["From"] = settings.EMAILS_FROM_EMAIL
    message["To"] = employee_email

    # --- BEAUTIFUL HTML TEMPLATE ---
    html = f"""
    <html>
    <body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f4f7f6;">
        <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 40px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
            <h1 style="color: #0d47a1; text-align: center;">Welcome, {employee_name}!</h1>
            <p style="font-size: 16px; color: #555; line-height: 1.6;">
                We are thrilled to have you join the team! To make your onboarding process as smooth as possible, we've set up your personal portal on <strong>OnboardAI</strong>.
            </p>
            <p style="font-size: 16px; color: #555; line-height: 1.6;">
                Your AI-powered agent is ready to help you with everything from setting up your accounts to scheduling your first meetings.
            </p>
            <div style="background-color: #e3f2fd; border-left: 5px solid #1976d2; padding: 20px; margin: 30px 0;">
                <h3 style="margin-top: 0; color: #1565c0;">Your Login Details:</h3>
                <p style="font-size: 16px; color: #333;"><strong>Portal URL:</strong> <a href="http://localhost:5173/login" style="color: #1976d2;">http://localhost:5173/login</a></p>
                <p style="font-size: 16px; color: #333;"><strong>Username:</strong> {employee_email}</p>
                <p style="font-size: 16px; color: #333;"><strong>Temporary Password:</strong> <strong style="font-size: 18px; color: #0d47a1;">{temp_password}</strong></p>
                <p style="font-size: 14px; color: #555; margin-top: 15px;"><em>Please change this password upon your first login for security.</em></p>
            </div>
            <p style="text-align: center;">
                <a href="http://localhost:5173/login" style="background-color: #1976d2; color: #ffffff; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-size: 16px; display: inline-block;">
                    Go to Your Portal
                </a>
            </p>
            <p style="font-size: 16px; color: #555; line-height: 1.6; margin-top: 30px;">
                If you have any questions, simply reply to this email or ask your AI assistant once you log in.
            </p>
            <p style="font-size: 16px; color: #555; line-height: 1.6;">Best,<br/>The OnboardAI Team</p>
        </div>
    </body>
    </html>
    """

    part2 = MIMEText(html, "html")
    message.attach(part2)

    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
        server.starttls()
        server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        server.sendmail(settings.EMAILS_FROM_EMAIL, employee_email, message.as_string())
    
    return f"Welcome email sent to {employee_email}"