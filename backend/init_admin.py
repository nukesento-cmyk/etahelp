# backend/init_admin.py
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.database import SessionLocal, init_db
from app.models.admin import Admin
from app.services.admin_auth import create_admin
import bcrypt
import getpass

def init_admin():
    """Initialize the main admin user"""
    
    print("=" * 50)
    print("  eTAhelp - Admin Initialization")
    print("=" * 50)
    print()
    
    # Initialize database
    print("📦 Initializing database...")
    init_db()
    print("✅ Database initialized")
    print()
    
    db = SessionLocal()
    
    try:
        # Check if admin already exists
        existing_admin = db.query(Admin).first()
        
        if existing_admin:
            print("⚠️  Admin already exists!")
            print(f"   Username: {existing_admin.username}")
            print(f"   Email: {existing_admin.email}")
            print()
            
            choice = input("Do you want to reset the admin password? (y/n): ")
            if choice.lower() == 'y':
                new_password = getpass.getpass("Enter new password: ")
                confirm_password = getpass.getpass("Confirm new password: ")
                
                if new_password != confirm_password:
                    print("❌ Passwords do not match!")
                    return
                
                existing_admin.set_password(new_password)
                db.commit()
                print("✅ Password updated successfully!")
            return
        
        print("👤 Creating main admin user...")
        print()
        
        # Get admin details
        username = input("Enter admin username: ").strip()
        if not username:
            username = "admin"
            print(f"   Using default username: {username}")
        
        email = input("Enter admin email: ").strip()
        if not email:
            email = "admin@etahelp.co.ke"
            print(f"   Using default email: {email}")
        
        full_name = input("Enter full name (optional): ").strip()
        if not full_name:
            full_name = "System Administrator"
        
        password = getpass.getpass("Enter admin password: ")
        confirm_password = getpass.getpass("Confirm admin password: ")
        
        if password != confirm_password:
            print("❌ Passwords do not match!")
            return
        
        if len(password) < 8:
            print("❌ Password must be at least 8 characters long!")
            return
        
        # Create admin
        admin = create_admin(db, username, email, password, full_name)
        
        print()
        print("✅ Admin created successfully!")
        print("=" * 50)
        print(f"   Username: {admin.username}")
        print(f"   Email: {admin.email}")
        print(f"   Name: {admin.full_name}")
        print("=" * 50)
        print()
        print("You can now login to the admin panel at:")
        print("   http://localhost:5173/admin/login")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    init_admin()