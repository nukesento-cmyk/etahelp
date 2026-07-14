# backend/app/routes/partner.py
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
import uuid
import logging

from app.database import get_db
from app.models import PartnerApplication, PartnerStatus, PartnerPlan
from app.schemas import PartnerApplicationCreate, PartnerApplicationResponse
from app.services.email import send_partner_application_confirmation
from app.config import Config

router = APIRouter(prefix="/api/partner", tags=["partner"])
logger = logging.getLogger(__name__)

def generate_partner_ref():
    return f"PARTNER-{uuid.uuid4().hex[:8].upper()}"

@router.get("/plans")
def get_plans():
    """Get available partner plans"""
    return {
        "plans": Config.get_partner_plans(),
        "currency": "USD"
    }

@router.post("/apply", response_model=PartnerApplicationResponse)
def apply_partner(
    data: PartnerApplicationCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    """Submit partner application"""
    
    # Check existing
    existing = db.query(PartnerApplication).filter(
        (PartnerApplication.company_email == data.company_email) |
        (PartnerApplication.company_registration == data.company_registration)
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Company already registered")
    
    # Get plan pricing
    plans = Config.get_partner_plans()
    plan_data = plans.get(data.selected_plan.value)
    if not plan_data:
        raise HTTPException(status_code=400, detail="Invalid plan")
    
    partner_ref = generate_partner_ref()
    
    partner = PartnerApplication(
        partner_reference=partner_ref,
        company_name=data.company_name,
        company_registration=data.company_registration,
        company_email=data.company_email,
        company_phone=data.company_phone,
        company_website=data.company_website,
        company_address=data.company_address,
        company_city=data.company_city,
        company_country=data.company_country,
        contact_name=data.contact_name,
        contact_title=data.contact_title,
        contact_email=data.contact_email,
        contact_phone=data.contact_phone,
        business_type=data.business_type,
        number_of_employees=data.number_of_employees,
        years_in_business=data.years_in_business,
        estimated_monthly_applications=data.estimated_monthly_applications,
        selected_plan=data.selected_plan,
        monthly_fee=plan_data["monthly_fee"],
        status=PartnerStatus.PENDING,
        additional_info=data.additional_info,
        referral_source=data.referral_source
    )
    
    db.add(partner)
    db.commit()
    db.refresh(partner)
    
    background_tasks.add_task(
        send_partner_application_confirmation,
        email=data.contact_email,
        partner_ref=partner_ref,
        company_name=data.company_name
    )
    
    return partner

@router.get("/application/{partner_reference}")
def get_application_status(partner_reference: str, db: Session = Depends(get_db)):
    """Get partner application status"""
    partner = db.query(PartnerApplication).filter(
        PartnerApplication.partner_reference == partner_reference
    ).first()
    
    if not partner:
        raise HTTPException(status_code=404, detail="Partner not found")
    
    return partner