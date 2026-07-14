# backend/app/schemas/application.py
from pydantic import BaseModel, EmailStr, Field, ConfigDict, validator
from typing import Optional, List
from datetime import datetime
from enum import Enum

class PackageType(str, Enum):
    GUIDED = "guided"
    DONE_FOR_YOU = "done_for_you"
    EXPEDITED = "expedited"

class ApplicationStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    SUBMITTED = "submitted"
    APPROVED = "approved"
    REJECTED = "rejected"
    NEEDS_INFO = "needs_info"

class FamilyMember(BaseModel):
    first_name: str
    last_name: str
    date_of_birth: str
    gender: str
    nationality: str
    passport_number: str
    passport_expiry_date: str
    relationship: str
    passport_photo_url: Optional[str] = None

class ApplicationBase(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=5)
    date_of_birth: str
    gender: str
    nationality: str = Field(..., min_length=2)
    country_of_birth: str = Field(..., min_length=2)
    passport_number: str = Field(..., min_length=5)
    passport_issue_date: str
    passport_expiry_date: str
    passport_issuing_country: str = Field(..., min_length=2)
    arrival_date: str
    departure_date: Optional[str] = None
    flight_number: str = Field(..., min_length=2)
    return_flight_number: Optional[str] = None
    departure_airport: str = Field(..., min_length=2)
    arrival_airport: str = Field(..., min_length=2)
    purpose_of_visit: str
    accommodation_type: str
    hotel_name: Optional[str] = None
    hotel_address: Optional[str] = None
    host_name: Optional[str] = None
    host_address: Optional[str] = None
    host_contact: Optional[str] = None
    host_id_document: Optional[str] = None
    emergency_name: str = Field(..., min_length=2)
    emergency_phone: str = Field(..., min_length=5)
    emergency_email: Optional[EmailStr] = None
    yellow_fever_vaccinated: bool = False
    permanent_address: str = Field(..., min_length=5)
    city: str = Field(..., min_length=2)
    country: str = Field(..., min_length=2)
    is_group: bool = False
    family_members: Optional[List[FamilyMember]] = None

class ApplicationCreate(ApplicationBase):
    package: PackageType

class ApplicationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    order_reference: str
    package: PackageType
    total_price: float
    is_paid: bool
    status: ApplicationStatus
    email: str
    first_name: str
    last_name: str
    created_at: datetime
    updated_at: Optional[datetime] = None

class ApplicationDetailResponse(ApplicationResponse):
    phone: str
    date_of_birth: str
    gender: str
    nationality: str
    country_of_birth: str
    passport_number: str
    passport_expiry_date: str
    arrival_date: str
    departure_date: Optional[str]
    flight_number: str
    return_flight_number: Optional[str]
    departure_airport: str
    arrival_airport: str
    purpose_of_visit: str
    accommodation_type: str
    hotel_name: Optional[str]
    hotel_address: Optional[str]
    host_name: Optional[str]
    host_address: Optional[str]
    permanent_address: str
    is_group: bool
    family_members: Optional[List[FamilyMember]]
    status_updates: Optional[List[dict]]
    eta_pdf_url: Optional[str]
    passport_photo_url: Optional[str] = None
    passport_scan_url: Optional[str] = None
    hotel_booking_url: Optional[str] = None
    invitation_letter_url: Optional[str] = None
    yellow_fever_cert_url: Optional[str] = None

class AdminApplicationUpdate(BaseModel):
    status: Optional[ApplicationStatus] = None
    notes: Optional[str] = None
    eta_pdf_url: Optional[str] = None
    passport_photo_url: Optional[str] = None
    passport_scan_url: Optional[str] = None
    hotel_booking_url: Optional[str] = None
    invitation_letter_url: Optional[str] = None
    yellow_fever_cert_url: Optional[str] = None