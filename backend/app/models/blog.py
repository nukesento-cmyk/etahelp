# backend/app/models/blog.py
from sqlalchemy import Column, Integer, String, DateTime, Text, Boolean, ForeignKey, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database import Base
import enum

class BlogStatus(str, enum.Enum):
    DRAFT = "draft"
    PUBLISHED = "published"
    ARCHIVED = "archived"

class BlogCategory(Base):
    __tablename__ = "blog_categories"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, nullable=False)
    slug = Column(String(100), unique=True, nullable=False)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    posts = relationship("BlogPost", back_populates="category")

class BlogPost(Base):
    __tablename__ = "blog_posts"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    slug = Column(String(255), unique=True, nullable=False, index=True)
    excerpt = Column(Text, nullable=True)
    content = Column(Text, nullable=False)
    featured_image = Column(String(500), nullable=True)
    
    # SEO
    meta_title = Column(String(255), nullable=True)
    meta_description = Column(String(500), nullable=True)
    meta_keywords = Column(String(255), nullable=True)
    
    # Status
    status = Column(String(20), default=BlogStatus.DRAFT)
    published_at = Column(DateTime(timezone=True), nullable=True)
    
    # Author
    author_name = Column(String(100), nullable=False)
    author_email = Column(String(255), nullable=True)
    author_bio = Column(Text, nullable=True)
    
    # Categories
    category_id = Column(Integer, ForeignKey("blog_categories.id"))
    tags = Column(JSON, default=list)
    
    # Stats
    view_count = Column(Integer, default=0)
    like_count = Column(Integer, default=0)
    share_count = Column(Integer, default=0)
    
    # Featured
    is_featured = Column(Boolean, default=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    category = relationship("BlogCategory", back_populates="posts")
    comments = relationship("BlogComment", back_populates="post", cascade="all, delete-orphan")

class BlogComment(Base):
    __tablename__ = "blog_comments"
    
    id = Column(Integer, primary_key=True, index=True)
    post_id = Column(Integer, ForeignKey("blog_posts.id"))
    
    author_name = Column(String(100), nullable=False)
    author_email = Column(String(255), nullable=False)
    author_website = Column(String(255), nullable=True)
    content = Column(Text, nullable=False)
    
    is_approved = Column(Boolean, default=False)
    is_spam = Column(Boolean, default=False)
    
    parent_id = Column(Integer, ForeignKey("blog_comments.id"), nullable=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    post = relationship("BlogPost", back_populates="comments")
    parent = relationship("BlogComment", remote_side=[id], back_populates="replies")
    replies = relationship("BlogComment", back_populates="parent", cascade="all, delete-orphan")