# backend/app/services/mpesa.py
import requests
import base64
import logging
from datetime import datetime
from typing import Optional, Dict, Any
from app.config import Config

logger = logging.getLogger(__name__)

class MpesaService:
    """M-Pesa Daraja API integration service"""
    
    def __init__(self):
        self.consumer_key = Config.MPESA_CONSUMER_KEY
        self.consumer_secret = Config.MPESA_CONSUMER_SECRET
        self.passkey = Config.MPESA_PASSKEY
        self.shortcode = Config.MPESA_SHORTCODE
        self.business_shortcode = Config.MPESA_BUSINESS_SHORTCODE or Config.MPESA_SHORTCODE
        self.callback_url = Config.MPESA_CALLBACK_URL
        self.environment = Config.MPESA_ENVIRONMENT
        # ✅ The phone number that will receive the money
        self.receiving_phone = Config.MPESA_PHONE_NUMBER
        
        if self.environment == "production":
            self.base_url = "https://api.safaricom.co.ke"
        else:
            self.base_url = "https://sandbox.safaricom.co.ke"
        
        self.auth_url = f"{self.base_url}/oauth/v1/generate?grant_type=client_credentials"
        self.stk_push_url = f"{self.base_url}/mpesa/stkpush/v1/processrequest"
        self.stk_query_url = f"{self.base_url}/mpesa/stkpushquery/v1/query"
    
    def get_access_token(self) -> Optional[str]:
        """Get OAuth access token"""
        try:
            response = requests.get(
                self.auth_url,
                auth=(self.consumer_key, self.consumer_secret),
                timeout=30
            )
            response.raise_for_status()
            data = response.json()
            return data.get("access_token")
        except Exception as e:
            logger.error(f"Failed to get M-Pesa access token: {e}")
            return None
    
    def initiate_stk_push(
        self,
        phone_number: str,
        amount: float,
        account_reference: str,
        transaction_desc: str = "eTA Application Payment"
    ) -> Dict[str, Any]:
        """Initiate STK Push payment"""
        
        if not Config.is_mpesa_configured():
            return {
                "success": False,
                "error": "M-Pesa is not configured"
            }
        
        # Format the phone number
        phone = self._format_phone_number(phone_number)
        if not phone:
            return {
                "success": False,
                "error": "Invalid phone number format. Use 2547XXXXXXXX"
            }
        
        # Format the receiving phone number
        receiving_phone = self._format_phone_number(self.receiving_phone)
        if not receiving_phone:
            return {
                "success": False,
                "error": "Invalid receiving phone number. Please check M-PESA_PHONE_NUMBER in .env"
            }
        
        access_token = self.get_access_token()
        if not access_token:
            return {
                "success": False,
                "error": "Failed to authenticate with M-Pesa"
            }
        
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
        password_str = f"{self.shortcode}{self.passkey}{timestamp}"
        password = base64.b64encode(password_str.encode()).decode()
        
        # ✅ The payload for STK Push
        # PartyA: The customer's phone number (payer)
        # PartyB: The business shortcode or receiving phone number
        payload = {
            "BusinessShortCode": self.shortcode,
            "Password": password,
            "Timestamp": timestamp,
            "TransactionType": "CustomerPayBillOnline",
            "Amount": int(amount),
            "PartyA": phone,  # Customer's phone number
            "PartyB": self.business_shortcode,  # Business shortcode
            "PhoneNumber": phone,  # Customer's phone number
            "CallBackURL": self.callback_url,
            "AccountReference": account_reference,
            "TransactionDesc": transaction_desc[:36]
        }
        
        logger.info(f"Initiating STK Push for {phone} amount {amount} reference {account_reference}")
        logger.info(f"Receiving phone number: {receiving_phone}")
        
        try:
            response = requests.post(
                self.stk_push_url,
                json=payload,
                headers={
                    "Authorization": f"Bearer {access_token}",
                    "Content-Type": "application/json"
                },
                timeout=60
            )
            response.raise_for_status()
            data = response.json()
            
            if data.get("ResponseCode") == "0":
                return {
                    "success": True,
                    "checkout_request_id": data.get("CheckoutRequestID"),
                    "merchant_request_id": data.get("MerchantRequestID"),
                    "response_description": data.get("ResponseDescription"),
                    "customer_message": data.get("CustomerMessage")
                }
            else:
                return {
                    "success": False,
                    "error": data.get("ResponseDescription", "Unknown error"),
                    "response_code": data.get("ResponseCode")
                }
        except Exception as e:
            logger.error(f"STK Push error: {e}")
            return {"success": False, "error": str(e)}
    
    def query_transaction_status(self, checkout_request_id: str) -> Dict[str, Any]:
        """Query transaction status"""
        access_token = self.get_access_token()
        if not access_token:
            return {"success": False, "error": "Failed to authenticate"}
        
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
        password_str = f"{self.shortcode}{self.passkey}{timestamp}"
        password = base64.b64encode(password_str.encode()).decode()
        
        payload = {
            "BusinessShortCode": self.shortcode,
            "Password": password,
            "Timestamp": timestamp,
            "CheckoutRequestID": checkout_request_id
        }
        
        try:
            response = requests.post(
                self.stk_query_url,
                json=payload,
                headers={
                    "Authorization": f"Bearer {access_token}",
                    "Content-Type": "application/json"
                },
                timeout=30
            )
            response.raise_for_status()
            data = response.json()
            
            result_code = data.get("ResultCode")
            if result_code == "0":
                return {
                    "success": True,
                    "status": "completed",
                    "result_desc": data.get("ResultDesc"),
                    "amount": data.get("Amount"),
                    "transaction_id": data.get("MpesaReceiptNumber")
                }
            elif result_code == "1037":
                return {
                    "success": False,
                    "status": "pending",
                    "result_desc": "Transaction pending"
                }
            else:
                return {
                    "success": False,
                    "status": "failed",
                    "result_desc": data.get("ResultDesc", "Transaction failed")
                }
        except Exception as e:
            logger.error(f"Status query error: {e}")
            return {"success": False, "error": str(e)}
    
    def _format_phone_number(self, phone: str) -> Optional[str]:
        """Format phone number to 2547XXXXXXXX"""
        if not phone:
            return None
        
        phone = str(phone).strip()
        
        # Remove any non-digit characters
        phone = ''.join(filter(str.isdigit, phone))
        
        # Handle different formats
        if phone.startswith("0") and len(phone) == 10:
            # 0712345678 -> 254712345678
            return "254" + phone[1:]
        elif phone.startswith("254") and len(phone) == 12:
            # 254712345678 -> 254712345678
            return phone
        elif len(phone) == 9 and phone.startswith("7"):
            # 712345678 -> 254712345678
            return "254" + phone
        elif len(phone) == 10 and phone.startswith("7"):
            # 7123456789 -> 2547123456789
            return "254" + phone
        elif len(phone) == 12 and phone.startswith("254"):
            return phone
        else:
            # Try to fix common formats
            if len(phone) > 10:
                # Remove country code if present
                if phone.startswith("254"):
                    return phone
                elif phone.startswith("0"):
                    return "254" + phone[1:]
            
            return None