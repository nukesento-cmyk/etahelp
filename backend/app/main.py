# backend/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os
import logging
from datetime import datetime

from app.config import Config
from app.database import init_db, test_db_connection
from app.routes.blog import router as blog_router

from app.routes import (
    applications_router,
    admin_router,
    partner_router,
    payment_router,
    mpesa_router
)
from app.routes.admin_auth import router as admin_auth_router

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize database
init_db()
test_db_connection()

# Create FastAPI app
app = FastAPI(
    title="eTAhelp API",
    description="Kenya eTA Application Assistance Service",
    version="1.0.0"
)

# ===== CORS Configuration - FIXED =====
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "https://etahelp.vercel.app",
        'https://etahelp.co.ke',

        Config.FRONTEND_URL,
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    allow_headers=[
        "Content-Type",
        "Authorization",
        "Accept",
        "X-Requested-With",
        "Access-Control-Allow-Origin",
        "Access-Control-Allow-Headers"
    ],
    expose_headers=["Content-Type"],
    max_age=600,  # Cache preflight requests for 10 minutes
)

# Add CORS headers to all responses (additional safety)
# @app.middleware("http")
# async def add_cors_headers(request, call_next):
#     response = await call_next(request)
#     response.headers["Access-Control-Allow-Origin"] = "*"
#     response.headers["Access-Control-Allow-Credentials"] = "true"
#     response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS, PATCH"
#     response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization, Accept"
#     return response

# Serve uploaded files
UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR, exist_ok=True)

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Include routers
app.include_router(applications_router)
app.include_router(admin_router)
app.include_router(partner_router)
app.include_router(payment_router)
app.include_router(mpesa_router)
app.include_router(blog_router)
app.include_router(admin_auth_router)


@app.get("/")
def root():
    return {
        "message": "eTAhelp API",
        "status": "running",
        "version": "1.0.0",
        "stripe": "configured" if Config.is_stripe_configured() else "not configured",
        "mpesa": "configured" if Config.is_mpesa_configured() else "not configured"
    }

@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    }

# Run
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=False)