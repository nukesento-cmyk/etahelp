# backend/app/services/payment.py
import stripe
import logging
from app.config import Config
from app.models import Application
from sqlalchemy.orm import Session

logger = logging.getLogger(__name__)

if Config.is_stripe_configured():
    stripe.api_key = Config.STRIPE_SECRET_KEY

def create_checkout_session(application: Application, db: Session):
    """Create Stripe Checkout session"""
    
    if not Config.is_stripe_configured():
        return {
            "success": False,
            "error": "Payment service is currently unavailable"
        }
    
    try:
        checkout_session = stripe.checkout.Session.create(
            payment_method_types=["card"],
            line_items=[{
                "price_data": {
                    "currency": "usd",
                    "product_data": {
                        "name": f"Kenya eTA - {application.package.value.replace('_', ' ').title()}",
                        "description": f"Kenya eTA Application - {application.order_reference}"
                    },
                    "unit_amount": int(application.total_price * 100),
                },
                "quantity": 1,
            }],
            mode="payment",
            success_url=f"{Config.FRONTEND_URL}/payment/success?session_id={{CHECKOUT_SESSION_ID}}&order_ref={application.order_reference}",
            cancel_url=f"{Config.FRONTEND_URL}/payment/cancel?order_ref={application.order_reference}",
            metadata={
                "application_id": application.id,
                "order_reference": application.order_reference
            },
            customer_email=application.email,
            client_reference_id=str(application.id)
        )
        
        # Update application
        application.stripe_payment_intent_id = checkout_session.payment_intent
        db.commit()
        
        return {
            "success": True,
            "session_id": checkout_session.id,
            "session_url": checkout_session.url
        }
        
    except Exception as e:
        logger.error(f"Stripe error: {e}")
        return {"success": False, "error": str(e)}