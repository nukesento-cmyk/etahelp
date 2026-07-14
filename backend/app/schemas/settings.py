# backend/app/schemas/settings.py
from pydantic import BaseModel, EmailStr, Field, ConfigDict, validator
from typing import Optional, List, Dict, Any
from datetime import datetime

class SettingsBase(BaseModel):
    # General Settings
    site_name: Optional[str] = Field(None, min_length=2, max_length=255)
    site_url: Optional[str] = Field(None, max_length=255)
    support_email: Optional[EmailStr] = None
    support_phone: Optional[str] = Field(None, max_length=50)
    address: Optional[str] = None
    
    # Admin Settings
    admin_name: Optional[str] = Field(None, min_length=2, max_length=255)
    admin_email: Optional[EmailStr] = None
    
    # Email Settings
    smtp_host: Optional[str] = Field(None, max_length=255)
    smtp_port: Optional[str] = Field(None, max_length=10)
    smtp_username: Optional[str] = Field(None, max_length=255)
    smtp_password: Optional[str] = Field(None, max_length=500)
    smtp_from_email: Optional[EmailStr] = None
    smtp_from_name: Optional[str] = Field(None, max_length=255)
    
    # Branding
    brand_color: Optional[str] = Field(None, pattern=r'^#[0-9a-fA-F]{6}$')
    brand_logo_url: Optional[str] = None
    favicon_url: Optional[str] = None
    
    # Security
    require_2fa: Optional[bool] = None
    session_timeout_minutes: Optional[int] = Field(None, ge=5, le=1440)
    max_login_attempts: Optional[int] = Field(None, ge=1, le=20)
    
    # Meta
    meta_description: Optional[str] = None
    meta_keywords: Optional[str] = None

class SettingsCreate(SettingsBase):
    pass

class SettingsUpdate(SettingsBase):
    # Password change fields (not stored in model)
    current_password: Optional[str] = None
    new_password: Optional[str] = Field(None, min_length=8)
    confirm_password: Optional[str] = None
    
    @validator('site_url')
    def validate_site_url(cls, v):
        if v and not v.startswith(('http://', 'https://')):
            raise ValueError('URL must start with http:// or https://')
        return v
    
    @validator('smtp_port')
    def validate_smtp_port(cls, v):
        if v:
            try:
                port = int(v)
                if not (1 <= port <= 65535):
                    raise ValueError('Port must be between 1 and 65535')
            except ValueError:
                raise ValueError('Port must be a valid number')
        return v
    
    @validator('new_password')
    def validate_new_password(cls, v):
        if v:
            if len(v) < 8:
                raise ValueError('Password must be at least 8 characters')
            if not any(c.isupper() for c in v):
                raise ValueError('Password must contain at least one uppercase letter')
            if not any(c.islower() for c in v):
                raise ValueError('Password must contain at least one lowercase letter')
            if not any(c.isdigit() for c in v):
                raise ValueError('Password must contain at least one number')
        return v
    
    @validator('confirm_password')
    def validate_confirm_password(cls, v, values):
        if 'new_password' in values and values['new_password']:
            if v != values['new_password']:
                raise ValueError('Passwords do not match')
        return v

class SettingsResponse(SettingsBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    site_name: str
    site_url: str
    support_email: str
    support_phone: str
    
    # Exclude sensitive fields
    smtp_password: Optional[str] = None
    admin_password_hash: Optional[str] = None
    
    # Branding
    brand_color: Optional[str]
    brand_logo_url: Optional[str]
    favicon_url: Optional[str]
    
    # Security
    require_2fa: bool
    session_timeout_minutes: int
    max_login_attempts: int
    
    # Meta
    meta_description: Optional[str]
    meta_keywords: Optional[str]
    
    # Feature flags
    features: Optional[Dict[str, Any]]
    
    # Timestamps
    created_at: datetime
    updated_at: Optional[datetime]
    last_updated_by: Optional[str]

class SMTPTestRequest(BaseModel):
    host: str = Field(..., max_length=255)
    port: str = Field(..., max_length=10)
    username: str = Field(..., max_length=255)
    password: str = Field(..., max_length=500)
    from_email: EmailStr
    from_name: str = Field(..., max_length=255)
    test_email: Optional[EmailStr] = None

class SettingsHistoryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    setting_key: str
    old_value: Optional[str]
    new_value: Optional[str]
    changed_by: str
    changed_at: datetime
    ip_address: Optional[str]