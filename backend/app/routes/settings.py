# backend/app/routes/settings.py
from fastapi import APIRouter, Depends, HTTPException, Request, BackgroundTasks
from sqlalchemy.orm import Session
from sqlalchemy import desc
from datetime import datetime
import logging
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import Optional
import bcrypt
from cryptography.fernet import Fernet
import os

from app.database import get_db
from app.models.settings import Settings
from app.models.admin import Admin  # Assuming you have an Admin model
from app.schemas.settings import (
    SettingsUpdate, SettingsResponse, 
    SMTPTestRequest, SettingsHistoryResponse
)
from app.utils.auth import get_current_admin

router = APIRouter(prefix="/api/admin/settings", tags=["settings"])
logger = logging.getLogger(__name__)

# Encryption for sensitive data
def get_encryption_key():
    key = os.getenv("ENCRYPTION_KEY")
    if not key:
        # Generate a key for development
        key = Fernet.generate_key()
        logger.warning("Using generated encryption key. Set ENCRYPTION_KEY in production!")
    return key

def encrypt_value(value: str) -> str:
    """Encrypt sensitive values"""
    if not value:
        return value
    fernet = Fernet(get_encryption_key())
    return fernet.encrypt(value.encode()).decode()

def decrypt_value(encrypted: str) -> str:
    """Decrypt sensitive values"""
    if not encrypted:
        return ""
    fernet = Fernet(get_encryption_key())
    return fernet.decrypt(encrypted.encode()).decode()

# ===== Get Settings =====

@router.get("", response_model=SettingsResponse)
def get_settings(
    current_admin: dict = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Get all settings"""
    settings = db.query(Settings).first()
    
    if not settings:
        # Create default settings
        settings = Settings()
        db.add(settings)
        db.commit()
        db.refresh(settings)
    
    # Decrypt SMTP password if it exists
    if settings.smtp_password_encrypted:
        try:
            settings.smtp_password = decrypt_value(settings.smtp_password_encrypted)
        except:
            settings.smtp_password = None
    else:
        settings.smtp_password = None
    
    return settings

# ===== Update Settings =====

@router.put("", response_model=SettingsResponse)
def update_settings(
    data: SettingsUpdate,
    request: Request,
    current_admin: dict = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Update settings"""
    settings = db.query(Settings).first()
    if not settings:
        settings = Settings()
        db.add(settings)
    
    # Handle password change
    if data.new_password and data.current_password:
        # Verify current password
        if settings.admin_password_hash:
            if not bcrypt.checkpw(
                data.current_password.encode('utf-8'),
                settings.admin_password_hash.encode('utf-8')
            ):
                raise HTTPException(400, "Current password is incorrect")
        
        # Hash new password
        hashed = bcrypt.hashpw(
            data.new_password.encode('utf-8'),
            bcrypt.gensalt()
        )
        settings.admin_password_hash = hashed.decode('utf-8')
    
    # Handle SMTP password encryption
    if data.smtp_password:
        settings.smtp_password_encrypted = encrypt_value(data.smtp_password)
    
    # Update all fields
    update_data = data.dict(exclude_unset=True)
    
    # Remove password fields from update (handled separately)
    exclude_fields = ['current_password', 'new_password', 'confirm_password', 'smtp_password']
    for field in exclude_fields:
        update_data.pop(field, None)
    
    for key, value in update_data.items():
        if hasattr(settings, key):
            setattr(settings, key, value)
    
    # Audit
    settings.last_updated_by = current_admin.get('email', 'unknown')
    
    db.commit()
    db.refresh(settings)
    
    # Decrypt SMTP password for response
    if settings.smtp_password_encrypted:
        try:
            settings.smtp_password = decrypt_value(settings.smtp_password_encrypted)
        except:
            settings.smtp_password = None
    
    return settings

# ===== Test SMTP Connection =====

@router.post("/test-smtp")
def test_smtp_connection(
    data: SMTPTestRequest,
    current_admin: dict = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Test SMTP connection"""
    try:
        # Create SMTP connection
        if data.port == '465':  # SSL
            server = smtplib.SMTP_SSL(data.host, int(data.port))
        else:  # TLS
            server = smtplib.SMTP(data.host, int(data.port))
            server.starttls()
        
        # Login
        if data.username and data.password:
            server.login(data.username, data.password)
        
        # Send test email
        msg = MIMEMultipart()
        msg['From'] = f"{data.from_name} <{data.from_email}>"
        test_email = data.test_email or data.from_email
        msg['To'] = test_email
        msg['Subject'] = "SMTP Connection Test"
        
        body = f"""
        Hello,
        
        This is a test email from your eTAhelp Kenya system.
        
        SMTP Configuration Test Results:
        - Host: {data.host}
        - Port: {data.port}
        - Username: {data.username}
        - From: {data.from_name} <{data.from_email}>
        - To: {test_email}
        - Status: ✅ Successful
        
        If you received this email, your SMTP configuration is working correctly.
        
        Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
        
        Best regards,
        eTAhelp Kenya System
        """
        
        msg.attach(MIMEText(body, 'plain'))
        server.send_message(msg)
        server.quit()
        
        return {
            "message": "SMTP connection successful! Test email sent.",
            "status": "success"
        }
        
    except smtplib.SMTPAuthenticationError:
        raise HTTPException(401, "SMTP authentication failed. Check your username and password.")
    except smtplib.SMTPConnectError:
        raise HTTPException(400, "Failed to connect to SMTP server. Check host and port.")
    except smtplib.SMTPServerDisconnected:
        raise HTTPException(400, "SMTP server disconnected unexpectedly.")
    except Exception as e:
        logger.error(f"SMTP test failed: {str(e)}")
        raise HTTPException(400, f"SMTP test failed: {str(e)}")

# ===== Reset Settings to Default =====

@router.post("/reset")
def reset_settings(
    current_admin: dict = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Reset settings to default values"""
    settings = db.query(Settings).first()
    if not settings:
        raise HTTPException(404, "Settings not found")
    
    # Reset to defaults
    settings.site_name = "eTAhelp Kenya"
    settings.site_url = "https://etahelp.co.ke"
    settings.support_email = "support@etahelp.co.ke"
    settings.support_phone = "+254 700 000 000"
    settings.address = "Nairobi, Kenya"
    settings.admin_name = "System Administrator"
    settings.admin_email = "admin@etahelp.co.ke"
    settings.smtp_host = ""
    settings.smtp_port = ""
    settings.smtp_username = ""
    settings.smtp_password_encrypted = ""
    settings.smtp_from_email = ""
    settings.smtp_from_name = ""
    settings.brand_color = "#2563EB"
    settings.brand_logo_url = ""
    settings.favicon_url = ""
    settings.require_2fa = False
    settings.session_timeout_minutes = 60
    settings.max_login_attempts = 5
    settings.meta_description = ""
    settings.meta_keywords = ""
    settings.features = {}
    settings.last_updated_by = current_admin.get('email', 'unknown')
    
    db.commit()
    
    return {"message": "Settings reset to default values successfully"}

# ===== Get Settings History =====

@router.get("/history", response_model=List[SettingsHistoryResponse])
def get_settings_history(
    limit: int = 50,
    current_admin: dict = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Get settings change history"""
    # This would require a separate audit log table
    # For now, return a placeholder
    # In production, implement SettingsAudit model
    
    return [
        {
            "id": 1,
            "setting_key": "site_name",
            "old_value": "Old Site Name",
            "new_value": "eTAhelp Kenya",
            "changed_by": "admin@etahelp.co.ke",
            "changed_at": datetime.now(),
            "ip_address": "127.0.0.1"
        }
    ]

# ===== Update Feature Flags =====

@router.patch("/features")
def update_feature_flags(
    features: dict,
    current_admin: dict = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Update feature flags"""
    settings = db.query(Settings).first()
    if not settings:
        settings = Settings()
        db.add(settings)
    
    if not settings.features:
        settings.features = {}
    
    settings.features.update(features)
    settings.last_updated_by = current_admin.get('email', 'unknown')
    
    db.commit()
    
    return {
        "message": "Feature flags updated successfully",
        "features": settings.features
    }