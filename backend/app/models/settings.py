# backend/app/models/settings.py
from sqlalchemy import Column, Integer, String, DateTime, Text, Boolean, JSON
from sqlalchemy.sql import func
from app.database import Base

class Settings(Base):
    __tablename__ = "settings"
    
    id = Column(Integer, primary_key=True, index=True)
    
    # General Settings
    site_name = Column(String(255), nullable=False, default="eTAhelp Kenya")
    site_url = Column(String(255), nullable=False, default="https://etahelp.co.ke")
    support_email = Column(String(255), nullable=False, default="support@etahelp.co.ke")
    support_phone = Column(String(50), nullable=False, default="+254 700 000 000")
    address = Column(Text, nullable=True)
    
    # Admin Settings
    admin_name = Column(String(255), nullable=False, default="System Administrator")
    admin_email = Column(String(255), nullable=False, default="admin@etahelp.co.ke")
    admin_password_hash = Column(String(255), nullable=True)  # Store hashed password
    
    # Email Settings (SMTP)
    smtp_host = Column(String(255), nullable=True)
    smtp_port = Column(String(10), nullable=True)
    smtp_username = Column(String(255), nullable=True)
    smtp_password_encrypted = Column(String(500), nullable=True)  # Encrypted
    smtp_from_email = Column(String(255), nullable=True)
    smtp_from_name = Column(String(255), nullable=True)
    
    # Email Templates (JSON)
    email_templates = Column(JSON, default=dict)
    
    # Branding Settings
    brand_color = Column(String(7), default="#2563EB")
    brand_logo_url = Column(String(500), nullable=True)
    favicon_url = Column(String(500), nullable=True)
    
    # Feature Flags
    features = Column(JSON, default=dict)
    
    # Security Settings
    require_2fa = Column(Boolean, default=False)
    session_timeout_minutes = Column(Integer, default=60)
    max_login_attempts = Column(Integer, default=5)
    
    # Meta
    meta_description = Column(Text, nullable=True)
    meta_keywords = Column(Text, nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Audit
    last_updated_by = Column(String(255), nullable=True)