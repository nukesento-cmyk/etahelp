# backend/reset_db.py
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.database import reset_db

if __name__ == "__main__":
    confirm = input("⚠️ This will DELETE ALL DATA. Are you sure? (yes/no): ")
    if confirm.lower() == "yes":
        reset_db()
        print("✅ Database reset complete")
    else:
        print("❌ Cancelled")