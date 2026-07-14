# backend/app/routes/applications.py
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks, Request
from sqlalchemy.orm import Session
from datetime import datetime
import uuid
import logging

from app.database import get_db
from app.models import Application, ApplicationStatus, StatusUpdate, PackageType
from app.schemas import ApplicationCreate, ApplicationResponse
from app.services.email import send_application_confirmation
from app.config import Config

router = APIRouter(prefix="/api/applications", tags=["applications"])
logger = logging.getLogger(__name__)

def generate_order_ref():
    return f"ETA-{uuid.uuid4().hex[:8].upper()}"

def get_package_price(package: PackageType) -> float:
    prices = {
        PackageType.GUIDED: 29.00,
        PackageType.DONE_FOR_YOU: 79.00,
        PackageType.EXPEDITED: 129.00,
    }
    return prices.get(package, 79.00)

@router.post("/", response_model=ApplicationResponse)  # Note the trailing slash
def create_application(
    data: ApplicationCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    """Create a new application"""
    
    logger.info(f"Received application data: {data.dict()}")
    
    try:
        price = get_package_price(data.package)
        order_ref = generate_order_ref()
        
        # Convert data to dict and handle nested objects
        app_data = data.dict(exclude={'package', 'family_members'})
        
        # Create application
        application = Application(
            order_reference=order_ref,
            package=data.package,
            total_price=price,
            status=ApplicationStatus.PENDING,
            **app_data
        )
        
        if data.is_group and data.family_members:
            application.family_members = [m.dict() for m in data.family_members]
        
        db.add(application)
        db.commit()
        db.refresh(application)
        
        # Add status update
        status_update = StatusUpdate(
            application_id=application.id,
            status=ApplicationStatus.PENDING,
            note="Application received, awaiting payment"
        )
        db.add(status_update)
        db.commit()
        
        # Send confirmation email
        background_tasks.add_task(
            send_application_confirmation,
            email=data.email,
            order_ref=order_ref,
            name=f"{data.first_name} {data.last_name}"
        )
        
        logger.info(f"Application created with ID: {application.id}, Order Ref: {order_ref}")
        
        return application
        
    except Exception as e:
        logger.error(f"Error creating application: {e}")
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/{order_reference}")
def get_application(order_reference: str, db: Session = Depends(get_db)):
    """Get application by order reference"""
    application = db.query(Application).filter(
        Application.order_reference == order_reference
    ).first()
    
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    
    return application

@router.get("/{order_reference}/status")
def get_application_status(order_reference: str, db: Session = Depends(get_db)):
    """Get application status by order reference"""
    application = db.query(Application).filter(
        Application.order_reference == order_reference
    ).first()
    
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    
    # Get status updates
    updates = db.query(StatusUpdate).filter(
        StatusUpdate.application_id == application.id
    ).order_by(StatusUpdate.created_at.desc()).all()
    
    return {
        "currentStatus": {
            "status": application.status,
            "note": updates[0].note if updates else None,
            "updated_at": updates[0].created_at if updates else None
        },
        "timeline": [
            {
                "status": update.status,
                "note": update.note,
                "created_at": update.created_at
            }
            for update in reversed(updates)
        ]
    }
    
@router.get("/debug/schema")
def debug_schema():
    """Debug endpoint to see the expected schema"""
    from app.schemas import ApplicationCreate
    import json
    
    # Get the schema
    schema = ApplicationCreate.schema()
    
    # Get required fields
    required_fields = schema.get('required', [])
    
    # Get all properties
    properties = schema.get('properties', {})
    
    return {
        "required_fields": required_fields,
        "properties": {k: v.get('type', 'unknown') for k, v in properties.items()},
        "full_schema": schema
    }