# backend/app/schemas/partner.py
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List
from datetime import datetime
from enum import Enum

class PartnerPlan(str, Enum):
    BASIC = "basic"
    PRO = "pro"
    ENTERPRISE = "enterprise"

class PartnerStatus(str, Enum):
    PENDING = "pending"
    ACTIVE = "active"
    SUSPENDED = "suspended"
    CANCELLED = "cancelled"

class PartnerApplicationCreate(BaseModel):
    company_name: str = Field(..., min_length=2, max_length=255)
    company_registration: str = Field(..., min_length=2, max_length=100)
    company_email: EmailStr
    company_phone: str = Field(..., min_length=5)
    company_website: Optional[str] = None
    company_address: str = Field(..., min_length=5)
    company_city: str = Field(..., min_length=2)
    company_country: str = Field(..., min_length=2)
    contact_name: str = Field(..., min_length=2, max_length=255)
    contact_title: Optional[str] = None
    contact_email: EmailStr
    contact_phone: str = Field(..., min_length=5)
    business_type: str = Field(..., min_length=2)
    number_of_employees: Optional[int] = None
    years_in_business: Optional[int] = None
    estimated_monthly_applications: Optional[int] = None
    selected_plan: PartnerPlan
    additional_info: Optional[str] = None
    referral_source: Optional[str] = None

class PartnerApplicationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    partner_reference: str
    company_name: str
    company_email: str
    company_phone: str
    contact_name: str
    contact_email: str
    selected_plan: PartnerPlan
    monthly_fee: float
    is_paid: bool
    status: PartnerStatus
    created_at: datetime
    updated_at: Optional[datetime] = None
    activated_at: Optional[datetime] = None

class PartnerApplicationDetailResponse(PartnerApplicationResponse):
    company_registration: str
    company_website: Optional[str]
    company_address: str
    company_city: str
    company_country: str
    contact_title: Optional[str]
    contact_phone: str
    business_type: str
    number_of_employees: Optional[int]
    years_in_business: Optional[int]
    estimated_monthly_applications: Optional[int]
    subscription_status: str
    admin_notes: Optional[str]
    additional_info: Optional[str]
    referral_source: Optional[str]

class PartnerAdminUpdate(BaseModel):
    status: Optional[PartnerStatus] = None
    admin_notes: Optional[str] = None
    monthly_fee: Optional[float] = None