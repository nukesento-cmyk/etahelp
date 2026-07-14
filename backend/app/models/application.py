# backend/app/models/application.py
from sqlalchemy import Column, Integer, String, DateTime, Float, Text, JSON, Enum, Boolean
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database import Base
import enum

class ApplicationStatus(str, enum.Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    SUBMITTED = "submitted"
    APPROVED = "approved"
    REJECTED = "rejected"
    NEEDS_INFO = "needs_info"

class PackageType(str, enum.Enum):
    GUIDED = "guided"
    DONE_FOR_YOU = "done_for_you"
    EXPEDITED = "expedited"

class Application(Base):
    __tablename__ = "applications"
    
    id = Column(Integer, primary_key=True, index=True)
    order_reference = Column(String(50), unique=True, index=True, nullable=False)
    
    # Package & pricing
    package = Column(Enum(PackageType), nullable=False)
    total_price = Column(Float, nullable=False)
    is_paid = Column(Boolean, default=False)
    stripe_payment_intent_id = Column(String(100), nullable=True)
    
    # Status
    status = Column(Enum(ApplicationStatus), default=ApplicationStatus.PENDING)
    
    # Personal
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    email = Column(String(255), nullable=False)
    phone = Column(String(50), nullable=False)
    date_of_birth = Column(String(20), nullable=False)
    gender = Column(String(20), nullable=False)
    nationality = Column(String(100), nullable=False)
    country_of_birth = Column(String(100), nullable=False)
    
    # Passport
    passport_number = Column(String(50), nullable=False)
    passport_issue_date = Column(String(20), nullable=False)
    passport_expiry_date = Column(String(20), nullable=False)
    passport_issuing_country = Column(String(100), nullable=False)
    
    # Travel
    arrival_date = Column(String(20), nullable=False)
    departure_date = Column(String(20), nullable=True)
    flight_number = Column(String(50), nullable=False)
    return_flight_number = Column(String(50), nullable=True)
    departure_airport = Column(String(100), nullable=False)
    arrival_airport = Column(String(100), nullable=False)
    purpose_of_visit = Column(String(50), nullable=False)
    
    # Accommodation
    accommodation_type = Column(String(50), nullable=False)
    hotel_name = Column(String(255), nullable=True)
    hotel_address = Column(String(255), nullable=True)
    host_name = Column(String(255), nullable=True)
    host_address = Column(String(255), nullable=True)
    host_contact = Column(String(100), nullable=True)
    host_id_document = Column(String(100), nullable=True)
    
    # Emergency
    emergency_name = Column(String(100), nullable=False)
    emergency_phone = Column(String(50), nullable=False)
    emergency_email = Column(String(255), nullable=True)
    
    # Health
    yellow_fever_vaccinated = Column(Boolean, default=False)
    
    # Address
    permanent_address = Column(Text, nullable=False)
    city = Column(String(100), nullable=False)
    country = Column(String(100), nullable=False)
    
    # File URLs
    passport_photo_url = Column(String(500), nullable=True)
    passport_scan_url = Column(String(500), nullable=True)
    hotel_booking_url = Column(String(500), nullable=True)
    invitation_letter_url = Column(String(500), nullable=True)
    yellow_fever_cert_url = Column(String(500), nullable=True)
    
    # Family
    is_group = Column(Boolean, default=False)
    family_members = Column(JSON, nullable=True)
    
    # Admin
    notes = Column(Text, nullable=True)
    submitted_at = Column(DateTime(timezone=True), nullable=True)
    approved_at = Column(DateTime(timezone=True), nullable=True)
    eta_pdf_url = Column(String(500), nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    status_updates = relationship("StatusUpdate", back_populates="application", cascade="all, delete-orphan")