# backend/app/routes/admin.py
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc, or_, func, and_
from datetime import datetime, timedelta
from typing import Optional
import logging

from app.database import get_db
from app.models import Application, ApplicationStatus, StatusUpdate, PartnerApplication, PartnerStatus
from app.schemas import AdminApplicationUpdate, PartnerAdminUpdate

router = APIRouter(prefix="/api/admin", tags=["admin"])
logger = logging.getLogger(__name__)

# ===== Stats Endpoint =====

@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    """Get admin dashboard statistics"""
    
    # Total applications
    total_applications = db.query(Application).count()
    
    # Applications by status
    status_counts = {}
    for status in ApplicationStatus:
        count = db.query(Application).filter(Application.status == status).count()
        status_counts[status.value] = count
    
    # Applications by package
    package_counts = {}
    from app.models import PackageType
    for package in PackageType:
        count = db.query(Application).filter(Application.package == package).count()
        package_counts[package.value] = count
    
    # Payment stats
    paid_applications = db.query(Application).filter(Application.is_paid == True).count()
    unpaid_applications = db.query(Application).filter(Application.is_paid == False).count()
    
    # Revenue
    total_revenue = db.query(func.sum(Application.total_price)).filter(
        Application.is_paid == True
    ).scalar() or 0
    
    # Recent activity (last 7 days)
    seven_days_ago = datetime.now() - timedelta(days=7)
    recent_activity = db.query(Application).filter(
        Application.created_at >= seven_days_ago
    ).count()
    
    # Partner stats
    total_partners = db.query(PartnerApplication).count()
    active_partners = db.query(PartnerApplication).filter(
        PartnerApplication.status == PartnerStatus.ACTIVE
    ).count()
    
    return {
        "total": total_applications,
        "by_status": status_counts,
        "by_package": package_counts,
        "payment": {
            "paid": paid_applications,
            "unpaid": unpaid_applications,
            "total_revenue": round(float(total_revenue), 2)
        },
        "recent_activity": recent_activity,
        "partners": {
            "total": total_partners,
            "active": active_partners
        }
    }

# ===== Application Admin =====

@router.get("/applications")
def get_applications(
    status: Optional[str] = None,
    search: Optional[str] = None,
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get all applications with filtering"""
    
    query = db.query(Application)
    
    if status:
        try:
            query = query.filter(Application.status == ApplicationStatus(status))
        except ValueError:
            pass
    
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            or_(
                Application.first_name.ilike(search_term),
                Application.last_name.ilike(search_term),
                Application.email.ilike(search_term),
                Application.order_reference.ilike(search_term),
                Application.phone.ilike(search_term)
            )
        )
    
    total = query.count()
    offset = (page - 1) * limit
    items = query.order_by(desc(Application.created_at)).offset(offset).limit(limit).all()
    
    return {
        "items": items,
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // limit if total > 0 else 0
    }

@router.get("/applications/{application_id}")
def get_application_detail(application_id: int, db: Session = Depends(get_db)):
    """Get application details"""
    application = db.query(Application).filter(Application.id == application_id).first()
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    
    updates = db.query(StatusUpdate).filter(
        StatusUpdate.application_id == application.id
    ).order_by(desc(StatusUpdate.created_at)).all()
    
    return {
        **application.__dict__,
        "status_updates": [u.__dict__ for u in updates]
    }

@router.put("/applications/{application_id}")
def update_application(
    application_id: int,
    update_data: AdminApplicationUpdate,
    db: Session = Depends(get_db)
):
    """Update application"""
    application = db.query(Application).filter(Application.id == application_id).first()
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    
    update_dict = update_data.dict(exclude_unset=True)
    for key, value in update_dict.items():
        if hasattr(application, key):
            setattr(application, key, value)
    
    if update_data.status:
        status_update = StatusUpdate(
            application_id=application.id,
            status=update_data.status,
            note=update_data.notes or f"Status changed to {update_data.status}"
        )
        db.add(status_update)
        
        if update_data.status == ApplicationStatus.APPROVED:
            application.approved_at = datetime.now()
    
    db.commit()
    db.refresh(application)
    
    return {"message": "Application updated", "application_id": application_id}

# ===== Partner Admin =====

@router.get("/partners")
def get_partners(
    status: Optional[str] = None,
    search: Optional[str] = None,
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get all partner applications"""
    query = db.query(PartnerApplication)
    
    if status:
        try:
            query = query.filter(PartnerApplication.status == PartnerStatus(status))
        except ValueError:
            pass
    
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            or_(
                PartnerApplication.company_name.ilike(search_term),
                PartnerApplication.company_email.ilike(search_term),
                PartnerApplication.partner_reference.ilike(search_term),
                PartnerApplication.contact_name.ilike(search_term),
                PartnerApplication.contact_email.ilike(search_term)
            )
        )
    
    total = query.count()
    offset = (page - 1) * limit
    items = query.order_by(desc(PartnerApplication.created_at)).offset(offset).limit(limit).all()
    
    return {
        "items": items,
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // limit if total > 0 else 0
    }

@router.get("/partners/{partner_id}")
def get_partner_detail(partner_id: int, db: Session = Depends(get_db)):
    """Get partner details"""
    partner = db.query(PartnerApplication).filter(PartnerApplication.id == partner_id).first()
    if not partner:
        raise HTTPException(status_code=404, detail="Partner not found")
    
    # Count applications for this partner
    application_count = db.query(Application).filter(
        Application.partner_reference == partner.partner_reference
    ).count() if hasattr(partner, 'partner_reference') else 0
    
    return {
        **partner.__dict__,
        "application_count": application_count
    }

@router.put("/partners/{partner_id}")
def update_partner(
    partner_id: int,
    update_data: PartnerAdminUpdate,
    db: Session = Depends(get_db)
):
    """Update partner application"""
    partner = db.query(PartnerApplication).filter(PartnerApplication.id == partner_id).first()
    if not partner:
        raise HTTPException(status_code=404, detail="Partner not found")
    
    update_dict = update_data.dict(exclude_unset=True)
    for key, value in update_dict.items():
        if hasattr(partner, key):
            setattr(partner, key, value)
    
    if update_data.status == PartnerStatus.ACTIVE:
        partner.activated_at = datetime.now()
    elif update_data.status == PartnerStatus.CANCELLED:
        partner.status = PartnerStatus.CANCELLED
    
    db.commit()
    db.refresh(partner)
    
    return {"message": "Partner updated", "partner_reference": partner.partner_reference}