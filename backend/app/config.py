# backend/app/config.py
import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    # Database
    DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./etahelp.db")
    
    # Stripe
    STRIPE_SECRET_KEY = os.getenv("STRIPE_SECRET_KEY")
    STRIPE_PUBLISHABLE_KEY = os.getenv("STRIPE_PUBLISHABLE_KEY")
    STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET")
    
    # M-Pesa
    MPESA_CONSUMER_KEY = os.getenv("MPESA_CONSUMER_KEY")
    MPESA_CONSUMER_SECRET = os.getenv("MPESA_CONSUMER_SECRET")
    MPESA_PASSKEY = os.getenv("MPESA_PASSKEY")
    MPESA_SHORTCODE = os.getenv("MPESA_SHORTCODE", "174379")
    MPESA_BUSINESS_SHORTCODE = os.getenv("MPESA_BUSINESS_SHORTCODE")
    MPESA_CALLBACK_URL = os.getenv("MPESA_CALLBACK_URL")
    MPESA_ENVIRONMENT = os.getenv("MPESA_ENVIRONMENT", "sandbox")
    MPESA_PHONE_NUMBER = os.getenv("MPESA_PHONE_NUMBER", "254700000000")

    
    # Partner Plans
    PARTNER_BASIC_FEE = float(os.getenv("PARTNER_BASIC_FEE", 99.00))
    PARTNER_PRO_FEE = float(os.getenv("PARTNER_PRO_FEE", 199.00))
    PARTNER_ENTERPRISE_FEE = float(os.getenv("PARTNER_ENTERPRISE_FEE", 499.00))
    
    PARTNER_BASIC_MAX_APPS = int(os.getenv("PARTNER_BASIC_MAX_APPS", 50))
    PARTNER_PRO_MAX_APPS = int(os.getenv("PARTNER_PRO_MAX_APPS", 200))
    PARTNER_ENTERPRISE_MAX_APPS = int(os.getenv("PARTNER_ENTERPRISE_MAX_APPS", 999999))
    
    PARTNER_BASIC_COMMISSION = float(os.getenv("PARTNER_BASIC_COMMISSION", 10.0))
    PARTNER_PRO_COMMISSION = float(os.getenv("PARTNER_PRO_COMMISSION", 15.0))
    PARTNER_ENTERPRISE_COMMISSION = float(os.getenv("PARTNER_ENTERPRISE_COMMISSION", 20.0))
    
    # Email
    SENDGRID_API_KEY = os.getenv("SENDGRID_API_KEY")
    SENDER_EMAIL = os.getenv("SENDER_EMAIL", "noreply@etahelp.co.ke")
    
    # Frontend
    FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")
    
    # Security
    SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-here")
    ALGORITHM = os.getenv("ALGORITHM", "HS256")
    
    @classmethod
    def get_partner_plans(cls):
        """Get all partner plan configurations"""
        return {
            "basic": {
                "monthly_fee": cls.PARTNER_BASIC_FEE,
                "description": "Perfect for small travel agencies",
                "features": [
                    "Up to 50 applications/month",
                    "White-label dashboard",
                    "Email support",
                    "Basic reporting"
                ],
                "max_applications": cls.PARTNER_BASIC_MAX_APPS,
                "commission_rate": cls.PARTNER_BASIC_COMMISSION
            },
            "pro": {
                "monthly_fee": cls.PARTNER_PRO_FEE,
                "description": "For growing travel businesses",
                "features": [
                    "Up to 200 applications/month",
                    "White-label dashboard",
                    "Priority email & phone support",
                    "Advanced reporting",
                    "API access",
                    "Bulk application processing"
                ],
                "max_applications": cls.PARTNER_PRO_MAX_APPS,
                "commission_rate": cls.PARTNER_PRO_COMMISSION
            },
            "enterprise": {
                "monthly_fee": cls.PARTNER_ENTERPRISE_FEE,
                "description": "For large tour operators and DMCs",
                "features": [
                    "Unlimited applications",
                    "Full white-label branding",
                    "24/7 priority support",
                    "Advanced analytics",
                    "API access",
                    "Dedicated account manager",
                    "Custom integration support",
                    "Multi-user access"
                ],
                "max_applications": cls.PARTNER_ENTERPRISE_MAX_APPS,
                "commission_rate": cls.PARTNER_ENTERPRISE_COMMISSION
            }
        }
    
    @classmethod
    def is_stripe_configured(cls):
        return cls.STRIPE_SECRET_KEY and cls.STRIPE_SECRET_KEY != "sk_test_xxx"
    
    @classmethod
    def is_mpesa_configured(cls):
        return all([
            cls.MPESA_CONSUMER_KEY,
            cls.MPESA_CONSUMER_SECRET,
            cls.MPESA_PASSKEY,
            cls.MPESA_SHORTCODE,
            cls.MPESA_CALLBACK_URL,
            cls.MPESA_CONSUMER_KEY != "your_consumer_key_here"
        ])