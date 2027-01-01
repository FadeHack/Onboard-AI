# OnboardAI 🤖✨

![Two OnboardAI screens: a new hire's portal with their task list and the AI assistant, and an admin's engineering onboarding workflow.](docs/images/overview.webp)

**OnboardAI** is an intelligent, agentic AI platform designed to automate and revolutionize the employee onboarding experience. It acts as a 24/7 personal guide for new hires and an autonomous assistant for HR and IT, handling everything from (simulated) account provisioning to meeting scheduling and task tracking.

Built for a hackathon, this project demonstrates a full-stack architecture featuring a FastAPI backend, a React/TypeScript frontend, and a powerful AI agent powered by AWS Bedrock.

## ✨ Key Features

*   **Conversational AI Agent:** A friendly chatbot interface where new hires can ask questions, get guidance, and even trigger actions. All agent responses are formatted in rich Markdown.
*   **Autonomous Actions:** The agent can perform real-world tasks:
    *   **Account Provisioning (Simulated):** Creates user accounts for services like GitHub, Jira, and Google Workspace, and remembers what it has created.
    *   **Smart Scheduling:** Directly integrates with **Google Calendar** to schedule and check for meetings.
    *   **Interactive Task Management:** Allows users to conversationally view and update their onboarding task status.
*   **Automated Welcome Emails:** A Celery-powered background worker sends beautifully formatted HTML welcome emails with login credentials to new employees.
*   **Comprehensive Admin Dashboard:** A secure portal for administrators to:
    *   Manage employees (CRUD).
    *   Create and manage dynamic onboarding workflows and their associated tasks (CRUD).
    *   View high-level analytics on onboarding progress.
*   **Modern, Responsive UI:** Built with React, TypeScript, Tailwind CSS, and `shadcn/ui` for a premium and consistent user experience on both desktop and mobile.

---

## 🛠️ Tech Stack

| Category          | Technology                                                              |
| ----------------- | ----------------------------------------------------------------------- |
| **Frontend**      | `React`, `TypeScript`, `Vite`, `Tailwind CSS`, `shadcn/ui`, `Zustand`     |
| **Backend**       | `Python`, `FastAPI`, `SQLAlchemy`, `Pydantic`                           |
| **AI Agent**      | `LangChain`, `AWS Bedrock (Claude 3.7 Sonnet)`, `LangGraph`                 |
| **Database**      | `PostgreSQL`, `Alembic` (for migrations)                                |
| **Task Queue**    | `Celery`, `Redis` (as Broker & Backend)                                 |
| **Integrations**  | `Google Calendar API`, `SMTP` (for email)                               |
| **Containerization**| `Docker`, `Docker Compose`                                              |

---

## 🚀 Getting Started

Follow these instructions to get the OnboardAI platform running on your local machine for development and testing.

### Prerequisites

1.  **Docker & Docker Compose:** Ensure you have Docker installed and running on your system. [Install Docker](https://docs.docker.com/get-docker/).
2.  **AWS CLI & SSO:** You must have the AWS CLI installed and configured to use AWS SSO for authentication. [Configure AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html).
3.  **Google Cloud Platform (GCP) Project:** A GCP project with the Google Calendar API enabled.
4.  **SMTP Credentials:** Access to an SMTP server (e.g., SendGrid, Mailgun, or a Gmail account with an App Password) to send emails.

### Step 1: Clone the Repository

```bash
git clone https://github.com/FadeHack/Onboard-AI
cd onboard-ai
```

### Step 2: AWS SSO Authentication

The application uses your local AWS credentials to communicate with AWS Bedrock. You must log in via AWS SSO before starting the application.

1.  Open your terminal and run the login command for your configured profile (e.g., `default`):
    ```bash
    aws sso login --profile default
    ```
2.  This will open a browser window. Follow the prompts to authorize the session.
3.  **Important:** These credentials are temporary and typically last for few hours. If you get an `ExpiredTokenException` error later, simply re-run this command and restart the Docker containers (`docker-compose restart backend worker`).

### Step 3: Google Calendar API Setup

The agent needs credentials to schedule meetings on a Google Calendar.

1.  **Enable the API & Create Credentials:**
    *   In your GCP project, enable the **Google Calendar API**.
    *   Go to "Credentials", click "+ CREATE CREDENTIALS" -> "OAuth client ID".
    *   Choose **"Desktop app"** as the application type.
    *   Download the JSON file and rename it to `credentials.json`.

2.  **Generate `token.json`:**
    *   Place the `credentials.json` file in a temporary local folder.
    *   Create a Python script (e.g., `generate_token.py`) in that same folder to run the one-time authorization flow. You can find a sample script for this in the official Google Calendar API Python quickstart docs.
    *   Run the script: `python generate_token.py`. This will open a browser, ask you to log in and grant permissions. Use a demo Google account for this.
    *   After authorization, a `token.json` file will be generated.

3.  **Place Credentials in Project:**
    *   Create a new folder in the backend directory: `backend/gcp_creds/`.
    *   Move both `credentials.json` and `token.json` into this `backend/gcp_creds/` folder.
    *   The project's `.gitignore` is configured to ignore this folder, keeping your secrets safe.

### Step 4: Configure Environment Variables

The application uses `.env` files for configuration.

1.  **Backend Configuration:**
    *   Navigate to the `backend/` directory.
    *   Create a file named `.env`.
    *   Copy the contents from `.env.example` (if provided) or add the following, filling in your SMTP details:
        ```env
        # backend/.env

        # Database
        DATABASE_URL=postgresql://user:password@db:5432/onboardai_db

        # JWT
        SECRET_KEY=a_very_secret_key_for_development
        ALGORITHM=HS256
        ACCESS_TOKEN_EXPIRE_MINUTES=30

        # Celery
        CELERY_BROKER_URL=redis://cache:6379/0
        CELERY_RESULT_BACKEND=redis://cache:6379/0

        # --- FILL IN YOUR EMAIL SETTINGS ---
        SMTP_HOST=your_smtp_host
        SMTP_PORT=your_smtp_port
        SMTP_USER=your_smtp_username
        SMTP_PASSWORD=your_smtp_password
        EMAILS_FROM_EMAIL=your_sender_email@example.com
        ```

2.  **Frontend Configuration:**
    *   Navigate to the `frontend/` directory.
    *   Create a file named `.env.local`.
    *   Add the following line to point the frontend to your local backend server:
        ```env
        # frontend/.env.local
        VITE_API_BASE_URL=http://localhost:8000/api/v1
        ```

### Step 5: Build and Run the Application with Docker

With all configurations in place, you can now start the entire application stack.

1.  From the **root directory** of the project, run the build and up command:
    ```bash
    docker-compose up --build -d
    ```
    *   The `--build` flag ensures Docker rebuilds your images with any new dependencies.
    *   The `-d` flag runs the containers in detached mode (in the background).

### Step 6: Run Database Migrations (First Time Only)

The first time you start the application, the PostgreSQL database will be empty. You need to run the Alembic migrations to create all the necessary tables.

1.  Wait for the containers to be fully up and running.
2.  Execute the migration command from your project root:
    ```bash
    docker-compose exec backend alembic upgrade head
    ```
    This command tells the `backend` container to find the latest migration script and apply it to the database. You only need to do this once.

### You're All Set!

Your OnboardAI instance is now running.
*   **Landing Page:** [http://localhost:5173/landing](http://localhost:5173/landing)
*   **Admin Login:** [http://localhost:5173/auth/admin/login](http://localhost:5173/auth/admin/login)
*   **Employee Login:** [http://localhost:5173/auth/employee/login](http://localhost:5173/auth/employee/login)
*   **Backend API Docs:** [http://localhost:8000/docs](http://localhost:8000/docs)

To view logs for any service, use `docker-compose logs -f <service_name>` (e.g., `backend`, `worker`, `frontend`).

---

## 🤝 The Team

This project was developed by **Team Zeros**.