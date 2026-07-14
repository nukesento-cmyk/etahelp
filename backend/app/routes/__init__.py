# backend/app/routes/__init__.py
from app.routes.applications import router as applications_router
from app.routes.admin import router as admin_router
from app.routes.partner import router as partner_router
from app.routes.payment import router as payment_router
from app.routes.mpesa import router as mpesa_router
from app.routes.blog import router as blog_router