# backend/app/services/email.py
import os
import logging
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from app.config import Config

logger = logging.getLogger(__name__)

def send_email(to_email: str, subject: str, html_content: str) -> bool:
    """Send email using SendGrid"""
    if not Config.SENDGRID_API_KEY or Config.SENDGRID_API_KEY == "SG.xxx":
        logger.info(f"📧 [DEV] Email would be sent to {to_email}: {subject}")
        return True
    
    try:
        message = Mail(
            from_email=Config.SENDER_EMAIL,
            to_emails=to_email,
            subject=subject,
            html_content=html_content
        )
        sg = SendGridAPIClient(Config.SENDGRID_API_KEY)
        response = sg.send(message)
        logger.info(f"✅ Email sent to {to_email}, Status: {response.status_code}")
        return response.status_code == 202
    except Exception as e:
        logger.error(f"❌ Error sending email: {e}")
        return False

def send_application_confirmation(email: str, order_ref: str, name: str):
    """Send application confirmation email"""
    subject = f"eTAhelp: Application Received - {order_ref}"
    html_content = f"""
    <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #0055A4;">Thank you for choosing eTAhelp!</h2>
            <p>Dear {name},</p>
            <p>We have received your Kenya eTA application.</p>
            <p><strong>Order Reference:</strong> <span style="color: #00A651; font-weight: bold;">{order_ref}</span></p>
            <p>Next steps:</p>
            <ol>
                <li>Complete payment for your application</li>
                <li>Once payment is confirmed, we'll process your application</li>
                <li>You'll receive your approved eTA via email</li>
            </ol>
            <p>Track your application: <a href="{Config.FRONTEND_URL}/track/{order_ref}" style="color: #0055A4;">{Config.FRONTEND_URL}/track/{order_ref}</a></p>
            <br>
            <p>Best regards,<br><strong>eTAhelp Team</strong></p>
        </body>
    </html>
    """
    return send_email(email, subject, html_content)

def send_partner_application_confirmation(email: str, partner_ref: str, company_name: str):
    """Send partner application confirmation email"""
    subject = f"eTAhelp Partner: Application Received - {partner_ref}"
    html_content = f"""
    <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #0055A4;">Thank you for applying to become a partner!</h2>
            <p>Dear {company_name},</p>
            <p>We have received your partner application.</p>
            <p><strong>Partner Reference:</strong> <span style="color: #00A651; font-weight: bold;">{partner_ref}</span></p>
            <p>We will review your application and get back to you shortly.</p>
            <br>
            <p>Best regards,<br><strong>eTAhelp Team</strong></p>
        </body>
    </html>
    """
    return send_email(email, subject, html_content)