# backend/app/models/partner.py
from sqlalchemy import Column, Integer, String, DateTime, Float, Text, Enum, Boolean, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database import Base
import enum

class PartnerStatus(str, enum.Enum):
    PENDING = "pending"
    ACTIVE = "active"
    SUSPENDED = "suspended"
    CANCELLED = "cancelled"

class PartnerPlan(str, enum.Enum):
    BASIC = "basic"
    PRO = "pro"
    ENTERPRISE = "enterprise"

class PartnerApplication(Base):
    __tablename__ = "partner_applications"
    
    id = Column(Integer, primary_key=True, index=True)
    partner_reference = Column(String(50), unique=True, index=True, nullable=False)
    
    # Company details
    company_name = Column(String(255), nullable=False)
    company_registration = Column(String(100), nullable=False)
    company_email = Column(String(255), nullable=False)
    company_phone = Column(String(50), nullable=False)
    company_website = Column(String(255), nullable=True)
    company_address = Column(Text, nullable=False)
    company_city = Column(String(100), nullable=False)
    company_country = Column(String(100), nullable=False)
    
    # Contact person
    contact_name = Column(String(255), nullable=False)
    contact_title = Column(String(100), nullable=True)
    contact_email = Column(String(255), nullable=False)
    contact_phone = Column(String(50), nullable=False)
    
    # Business details
    business_type = Column(String(100), nullable=False)
    number_of_employees = Column(Integer, nullable=True)
    years_in_business = Column(Integer, nullable=True)
    estimated_monthly_applications = Column(Integer, nullable=True)
    
    # Partner plan
    selected_plan = Column(Enum(PartnerPlan), nullable=False)
    monthly_fee = Column(Float, nullable=False)
    
    # Payment
    is_paid = Column(Boolean, default=False)
    stripe_subscription_id = Column(String(100), nullable=True)
    subscription_status = Column(String(50), default="pending")
    
    # Status
    status = Column(Enum(PartnerStatus), default=PartnerStatus.PENDING)
    
    # Additional info
    additional_info = Column(Text, nullable=True)
    referral_source = Column(String(100), nullable=True)
    
    # Admin notes
    admin_notes = Column(Text, nullable=True)
    approved_at = Column(DateTime(timezone=True), nullable=True)
    activated_at = Column(DateTime(timezone=True), nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    users = relationship("PartnerUser", back_populates="partner_application", cascade="all, delete-orphan")

class PartnerUser(Base):
    __tablename__ = "partner_users"
    
    id = Column(Integer, primary_key=True, index=True)
    partner_application_id = Column(Integer, ForeignKey("partner_applications.id"))
    
    email = Column(String(255), unique=True, nullable=False)
    username = Column(String(100), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    phone = Column(String(50), nullable=True)
    
    is_admin = Column(Boolean, default=False)
    is_active = Column(Boolean, default=True)
    
    last_login = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    partner_application = relationship("PartnerApplication", back_populates="users")

class PartnerClient(Base):
    __tablename__ = "partner_clients"
    
    id = Column(Integer, primary_key=True, index=True)
    partner_application_id = Column(Integer, ForeignKey("partner_applications.id"))
    application_id = Column(Integer, ForeignKey("applications.id"))
    
    client_reference = Column(String(50), unique=True, index=True)
    status = Column(String(50), default="active")
    
    commission_amount = Column(Float, nullable=True)
    commission_paid = Column(Boolean, default=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    partner_application = relationship("PartnerApplication")
    application = relationship("Application")