# backend/migrate_db.py
import sqlite3
import os
import sys

def migrate_database():
    """Add missing columns to existing database"""
    
    db_path = os.getenv("DATABASE_URL", "sqlite:///./etahelp.db").replace("sqlite:///", "")
    
    if not os.path.exists(db_path):
        print(f"❌ Database not found at {db_path}")
        return False
    
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        # Check if partner_reference column exists
        cursor.execute("PRAGMA table_info(applications)")
        columns = [col[1] for col in cursor.fetchall()]
        
        # List of columns to add if missing
        columns_to_add = [
            ("partner_reference", "VARCHAR(50)"),
            ("partner_commission", "FLOAT"),
            ("stripe_session_id", "VARCHAR(100)"),
            ("mpesa_checkout_request_id", "VARCHAR(100)"),
            ("mpesa_receipt_number", "VARCHAR(100)")
        ]
        
        added_count = 0
        for col_name, col_type in columns_to_add:
            if col_name not in columns:
                try:
                    cursor.execute(f"ALTER TABLE applications ADD COLUMN {col_name} {col_type}")
                    print(f"✅ Added column: {col_name}")
                    added_count += 1
                except sqlite3.OperationalError as e:
                    print(f"⚠️ Could not add {col_name}: {e}")
            else:
                print(f"⏭️ Column already exists: {col_name}")
        
        conn.commit()
        conn.close()
        
        if added_count > 0:
            print(f"✅ Migration complete! Added {added_count} columns.")
        else:
            print("✅ No migration needed - all columns exist.")
        
        return True
        
    except Exception as e:
        print(f"❌ Migration failed: {e}")
        return False

if __name__ == "__main__":
    print("🔄 Running database migration...")
    success = migrate_database()
    sys.exit(0 if success else 1)