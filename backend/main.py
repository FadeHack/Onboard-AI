# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# --- IMPORTANT: Add CORS middleware ---
# This allows your frontend (running on localhost:5173) to make requests
# to your backend (running on localhost:8000).
origins = [
    "http://localhost:5173",
    "http://localhost",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ------------------------------------

@app.get("/api/v1/health")
def read_health():
    return {"status": "ok"}