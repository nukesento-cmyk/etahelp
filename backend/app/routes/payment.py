# backend/app/routes/payment.py
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Application
from app.schemas import PaymentIntentCreate, PaymentIntentResponse
from app.services.payment import create_checkout_session

router = APIRouter(prefix="/api/payment", tags=["payment"])

@router.post("/create-checkout-session", response_model=PaymentIntentResponse)
def create_checkout(data: PaymentIntentCreate, db: Session = Depends(get_db)):
    """Create Stripe Checkout session"""
    
    application = db.query(Application).filter(Application.id == data.application_id).first()
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    
    if application.is_paid:
        raise HTTPException(status_code=400, detail="Application already paid")
    
    result = create_checkout_session(application, db)
    
    if not result["success"]:
        raise HTTPException(status_code=500, detail=result["error"])
    
    return {
        "session_id": result["session_id"],
        "session_url": result["session_url"],
        "order_reference": application.order_reference
    }

@router.get("/success")
def payment_success(session_id: str, order_ref: str, db: Session = Depends(get_db)):
    """Payment success callback"""
    return {
        "success": True,
        "order_reference": order_ref,
        "message": "Payment successful! Your application is being processed."
    }

@router.get("/cancel")
def payment_cancel(order_ref: str):
    """Payment cancel callback"""
    return {
        "success": False,
        "order_reference": order_ref,
        "message": "Payment was cancelled."
    }