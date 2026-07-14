# backend/app/routes/admin_auth.py
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import jwt
from pydantic import BaseModel
import logging

from app.database import get_db
from app.models.admin import Admin
from app.services.admin_auth import authenticate_admin, get_admin_by_username
from app.config import Config

router = APIRouter(prefix="/api/admin/auth", tags=["admin-auth"])
security = HTTPBearer()
logger = logging.getLogger(__name__)

# Pydantic models
class AdminLoginRequest(BaseModel):
    username: str
    password: str

class AdminLoginResponse(BaseModel):
    access_token: str
    token_type: str
    user: dict

class AdminChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str

# JWT functions
def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(hours=24)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, Config.SECRET_KEY, algorithm=Config.ALGORITHM)
    return encoded_jwt

def verify_token(token: str):
    try:
        payload = jwt.decode(token, Config.SECRET_KEY, algorithms=[Config.ALGORITHM])
        return payload
    except jwt.PyJWTError as e:
        logger.error(f"Token verification error: {e}")
        return None

def get_current_admin(token: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    """Get current admin from JWT token"""
    payload = verify_token(token.credentials)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    username = payload.get("sub")
    if not username:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    admin = get_admin_by_username(db, username)
    if not admin:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not admin.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is disabled"
        )
    
    return admin

@router.post("/login", response_model=AdminLoginResponse)
def admin_login(request: AdminLoginRequest, db: Session = Depends(get_db)):
    """Admin login endpoint"""
    
    # ✅ Log the request for debugging
    logger.info(f"Login attempt for username: {request.username}")
    
    try:
        admin = authenticate_admin(db, request.username, request.password)
        
        if not admin:
            logger.warning(f"Login failed for username: {request.username}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid username or password"
            )
        
        # Create access token
        access_token = create_access_token(
            data={"sub": admin.username, "admin_id": admin.id},
            expires_delta=timedelta(hours=24)
        )
        
        logger.info(f"Login successful for username: {request.username}")
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": admin.id,
                "username": admin.username,
                "email": admin.email,
                "full_name": admin.full_name,
                "is_super_admin": admin.is_super_admin
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Login error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred during login"
        )

@router.post("/logout")
def admin_logout():
    """Admin logout endpoint"""
    return {"message": "Logged out successfully"}

@router.get("/me")
def get_me(current_admin: Admin = Depends(get_current_admin)):
    """Get current admin profile"""
    return {
        "id": current_admin.id,
        "username": current_admin.username,
        "email": current_admin.email,
        "full_name": current_admin.full_name,
        "is_super_admin": current_admin.is_super_admin,
        "last_login": current_admin.last_login
    }

@router.post("/change-password")
def change_password(
    request: AdminChangePasswordRequest,
    current_admin: Admin = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Change admin password"""
    
    if not current_admin.check_password(request.current_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect"
        )
    
    if len(request.new_password) < 8:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be at least 8 characters long"
        )
    
    current_admin.set_password(request.new_password)
    db.commit()
    
    return {"message": "Password changed successfully"}