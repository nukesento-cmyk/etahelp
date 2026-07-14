# backend/app/schemas/payment.py
from pydantic import BaseModel
from typing import Optional

class PaymentIntentCreate(BaseModel):
    application_id: int

class PaymentIntentResponse(BaseModel):
    session_id: str
    session_url: str
    order_reference: str

class PaymentSuccessResponse(BaseModel):
    success: bool
    order_reference: str
    message: str

class MpesaPaymentRequest(BaseModel):
    application_id: int
    phone_number: str

class MpesaPaymentResponse(BaseModel):
    success: bool
    message: str
    checkout_request_id: Optional[str] = None
    order_reference: Optional[str] = None