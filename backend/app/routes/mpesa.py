# backend/app/routes/mpesa.py
from fastapi import APIRouter, Depends, HTTPException, Request, BackgroundTasks
from sqlalchemy.orm import Session
import logging

from app.database import get_db
from app.models import Application, ApplicationStatus, StatusUpdate
from app.services.mpesa import MpesaService
from app.schemas import MpesaPaymentRequest
from app.config import Config
from app.services.email import send_email

router = APIRouter(prefix="/api/mpesa", tags=["mpesa"])
logger = logging.getLogger(__name__)

@router.post("/initiate")
def initiate_mpesa_payment(
    data: MpesaPaymentRequest,
    db: Session = Depends(get_db)
):
    """Initiate M-Pesa STK Push payment"""
    
    if not Config.is_mpesa_configured():
        raise HTTPException(
            status_code=503,
            detail="M-Pesa payment is currently unavailable. Please use card payment."
        )
    
    application = db.query(Application).filter(Application.id == data.application_id).first()
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    
    if application.is_paid:
        raise HTTPException(status_code=400, detail="Application already paid")
    
    mpesa = MpesaService()
    
    # Convert USD to KES (using a fixed rate for simplicity)
    # In production, you might want to use a live exchange rate API
    USD_TO_KES = 150
    amount_kes = int(float(application.total_price) * USD_TO_KES)
    
    logger.info(f"Processing M-Pesa payment for application {application.order_reference}")
    logger.info(f"Amount: KES {amount_kes} (${application.total_price})")
    logger.info(f"Customer phone: {data.phone_number}")
    logger.info(f"Receiving phone: {mpesa.receiving_phone}")
    
    result = mpesa.initiate_stk_push(
        phone_number=data.phone_number,
        amount=amount_kes,
        account_reference=application.order_reference,
        transaction_desc=f"eTA Application {application.order_reference}"
    )
    
    if result.get("success"):
        checkout_id = result.get("checkout_request_id")
        application.notes = f"M-Pesa Checkout ID: {checkout_id}"
        
        status_update = StatusUpdate(
            application_id=application.id,
            status=ApplicationStatus.PENDING,
            note=f"M-Pesa STK Push sent to {data.phone_number}. Amount KES {amount_kes}. Check your phone to complete payment."
        )
        db.add(status_update)
        db.commit()
        
        logger.info(f"STK Push sent successfully. Checkout ID: {checkout_id}")
        
        return {
            "success": True,
            "message": "STK Push sent successfully",
            "checkout_request_id": checkout_id,
            "order_reference": application.order_reference,
            "receiving_phone": mpesa.receiving_phone
        }
    
    logger.error(f"STK Push failed: {result.get('error')}")
    return {
        "success": False,
        "message": result.get("error", "Failed to initiate M-Pesa payment")
    }

@router.post("/callback")
async def mpesa_callback(request: Request, db: Session = Depends(get_db)):
    """M-Pesa callback endpoint"""
    try:
        data = await request.json()
        logger.info(f"Received M-Pesa callback: {data}")
        
        body = data.get("Body", {})
        stk_callback = body.get("stkCallback", {})
        
        result_code = stk_callback.get("ResultCode")
        result_desc = stk_callback.get("ResultDesc")
        checkout_request_id = stk_callback.get("CheckoutRequestID")
        
        metadata = stk_callback.get("CallbackMetadata", {})
        items = metadata.get("Item", [])
        
        account_ref = None
        amount = None
        mpesa_receipt = None
        transaction_date = None
        phone_number = None
        
        for item in items:
            name = item.get("Name")
            value = item.get("Value")
            
            if name == "AccountReference":
                account_ref = value
            elif name == "Amount":
                amount = value
            elif name == "MpesaReceiptNumber":
                mpesa_receipt = value
            elif name == "TransactionDate":
                transaction_date = value
            elif name == "PhoneNumber":
                phone_number = value
        
        # Find application by order reference
        application = None
        if account_ref:
            application = db.query(Application).filter(
                Application.order_reference == account_ref
            ).first()
        
        if not application:
            logger.warning(f"No application found for AccountReference: {account_ref}")
            return {"ResultCode": 0, "ResultDesc": "Success"}
        
        if result_code == "0":
            # Payment successful
            application.is_paid = True
            application.status = ApplicationStatus.PROCESSING
            
            status_update = StatusUpdate(
                application_id=application.id,
                status=ApplicationStatus.PROCESSING,
                note=f"M-Pesa payment confirmed. Receipt: {mpesa_receipt}, Amount: KES {amount}"
            )
            db.add(status_update)
            db.commit()
            
            logger.info(f"✅ M-Pesa payment confirmed for {application.order_reference}")
            logger.info(f"   Receipt: {mpesa_receipt}, Amount: KES {amount}")
            
            # Send confirmation email
            try:
                subject = f"Payment Confirmed - {application.order_reference}"
                html_content = f"""
                <html>
                    <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                        <h2 style="color: #0055A4;">Payment Confirmed!</h2>
                        <p>Dear {application.first_name} {application.last_name},</p>
                        <p>We have confirmed your M-Pesa payment for your Kenya eTA application.</p>
                        <p><strong>Order Reference:</strong> {application.order_reference}</p>
                        <p><strong>Amount:</strong> KES {amount}</p>
                        <p><strong>M-Pesa Receipt:</strong> {mpesa_receipt}</p>
                        <p>Your application is now being processed. You will receive your eTA within 24-72 hours.</p>
                        <br>
                        <p>Track your application: <a href="{Config.FRONTEND_URL}/track?ref={application.order_reference}" style="color: #0055A4;">{Config.FRONTEND_URL}/track?ref={application.order_reference}</a></p>
                        <br>
                        <p>Best regards,<br><strong>eTAhelp Team</strong></p>
                    </body>
                </html>
                """
                send_email(application.email, subject, html_content)
            except Exception as e:
                logger.error(f"Failed to send confirmation email: {e}")
            
        else:
            status_update = StatusUpdate(
                application_id=application.id,
                status=ApplicationStatus.PENDING,
                note=f"M-Pesa payment failed: {result_desc}"
            )
            db.add(status_update)
            db.commit()
            logger.warning(f"❌ M-Pesa payment failed: {result_desc}")
        
        return {"ResultCode": 0, "ResultDesc": "Success"}
        
    except Exception as e:
        logger.error(f"Error processing M-Pesa callback: {e}")
        return {"ResultCode": 0, "ResultDesc": "Success"}

@router.get("/status/{checkout_request_id}")
def get_transaction_status(checkout_request_id: str):
    """Check M-Pesa transaction status"""
    mpesa = MpesaService()
    result = mpesa.query_transaction_status(checkout_request_id)
    return result

@router.get("/receiving-phone")
def get_receiving_phone():
    """Get the M-Pesa phone number that receives payments"""
    return {
        "phone": Config.MPESA_PHONE_NUMBER
    }