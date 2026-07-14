# backend/app/database.py
from sqlalchemy import create_engine, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from app.config import Config
import logging

logger = logging.getLogger(__name__)

# Create engine
DATABASE_URL = Config.DATABASE_URL

if DATABASE_URL.startswith("sqlite:///"):
    engine = create_engine(
        DATABASE_URL,
        connect_args={"check_same_thread": False},
        echo=False
    )
else:
    engine = create_engine(DATABASE_URL, echo=False)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db() -> Session:
    """Get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    """Initialize database - create all tables"""
    try:
        # Import all models to register them
        from app.models import application, partner, status_update, blog
        
        # Create tables
        Base.metadata.create_all(bind=engine)
        logger.info("✅ Database tables created/verified")
        return True
    except Exception as e:
        logger.error(f"❌ Database initialization failed: {e}")
        return False

def test_db_connection():
    """Test database connection"""
    try:
        with engine.connect() as conn:
            if DATABASE_URL.startswith("sqlite:///"):
                conn.execute(text("SELECT 1"))
            else:
                conn.execute("SELECT 1")
        logger.info("✅ Database connection successful!")
        return True
    except Exception as e:
        logger.error(f"❌ Database connection failed: {e}")
        return False

def reset_db():
    """Drop and recreate all tables (development only)"""
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    logger.info("🔄 Database reset complete")