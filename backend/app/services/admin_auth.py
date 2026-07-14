# backend/app/services/admin_auth.py
from sqlalchemy.orm import Session
from app.models.admin import Admin
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

def create_admin(db: Session, username: str, email: str, password: str, full_name: str = None) -> Admin:
    """Create a new admin user"""
    
    # Check if admin already exists
    existing_admin = db.query(Admin).filter(
        (Admin.username == username) | (Admin.email == email)
    ).first()
    
    if existing_admin:
        raise ValueError("Admin with this username or email already exists")
    
    admin = Admin(
        username=username,
        email=email,
        full_name=full_name or username,
        is_active=True,
        is_super_admin=True
    )
    admin.set_password(password)
    
    db.add(admin)
    db.commit()
    db.refresh(admin)
    
    logger.info(f"Admin created: {username} ({email})")
    return admin

def get_admin_by_username(db: Session, username: str) -> Admin:
    """Get admin by username"""
    return db.query(Admin).filter(Admin.username == username).first()

def get_admin_by_email(db: Session, email: str) -> Admin:
    """Get admin by email"""
    return db.query(Admin).filter(Admin.email == email).first()

def authenticate_admin(db: Session, username: str, password: str) -> Admin:
    """Authenticate admin with username and password"""
    admin = get_admin_by_username(db, username)
    
    if not admin:
        return None
    
    if not admin.is_active:
        return None
    
    if admin.check_password(password):
        # Update last login
        admin.last_login = datetime.now()
        db.commit()
        return admin
    
    return None

def update_admin_password(db: Session, admin_id: int, new_password: str) -> bool:
    """Update admin password"""
    admin = db.query(Admin).filter(Admin.id == admin_id).first()
    if not admin:
        return False
    
    admin.set_password(new_password)
    db.commit()
    return True

def update_admin_status(db: Session, admin_id: int, is_active: bool) -> bool:
    """Update admin active status"""
    admin = db.query(Admin).filter(Admin.id == admin_id).first()
    if not admin:
        return False
    
    admin.is_active = is_active
    db.commit()
    return True

def get_all_admins(db: Session):
    """Get all admins"""
    return db.query(Admin).all()