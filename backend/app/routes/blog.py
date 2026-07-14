# backend/app/routes/blog.py
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc, or_
from datetime import datetime
import uuid
import logging
from typing import Optional

from app.database import get_db
from app.models.blog import BlogPost, BlogCategory, BlogComment, BlogStatus
from app.schemas.blog import (
    BlogPostCreate, BlogPostUpdate, BlogPostResponse, BlogPostDetailResponse,
    BlogCategoryCreate, BlogCategoryResponse,
    BlogCommentCreate, BlogCommentResponse
)

router = APIRouter(prefix="/api/blog", tags=["blog"])
logger = logging.getLogger(__name__)

def generate_slug(text: str) -> str:
    """Generate URL-friendly slug"""
    slug = text.lower().strip()
    slug = slug.replace(" ", "-")
    slug = ''.join(c for c in slug if c.isalnum() or c == '-')
    return slug[:200]

# ===== Categories =====

@router.get("/categories", response_model=list[BlogCategoryResponse])
def get_categories(db: Session = Depends(get_db)):
    """Get all blog categories"""
    categories = db.query(BlogCategory).all()
    for cat in categories:
        cat.post_count = db.query(BlogPost).filter(
            BlogPost.category_id == cat.id,
            BlogPost.status == BlogStatus.PUBLISHED
        ).count()
    return categories

@router.post("/categories", response_model=BlogCategoryResponse)
def create_category(data: BlogCategoryCreate, db: Session = Depends(get_db)):
    """Create new blog category"""
    slug = generate_slug(data.name)
    
    # Check unique
    existing = db.query(BlogCategory).filter(BlogCategory.slug == slug).first()
    if existing:
        raise HTTPException(400, "Category with this name already exists")
    
    category = BlogCategory(
        name=data.name,
        slug=slug,
        description=data.description
    )
    db.add(category)
    db.commit()
    db.refresh(category)
    return category

# ===== Posts =====

@router.get("/posts", response_model=dict)
def get_posts(
    status: Optional[str] = None,
    category: Optional[str] = None,
    tag: Optional[str] = None,
    search: Optional[str] = None,
    featured: Optional[bool] = None,
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get blog posts with filtering"""
    
    query = db.query(BlogPost)
    
    # Filter by status
    if status:
        try:
            query = query.filter(BlogPost.status == BlogStatus(status))
        except ValueError:
            pass
    
    # Filter by category slug
    if category:
        query = query.join(BlogCategory).filter(BlogCategory.slug == category)
    
    # Filter by tag
    if tag:
        from sqlalchemy import JSON
        query = query.filter(BlogPost.tags.contains([tag]))
    
    # Search
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            or_(
                BlogPost.title.ilike(search_term),
                BlogPost.content.ilike(search_term),
                BlogPost.excerpt.ilike(search_term)
            )
        )
    
    # Featured
    if featured is not None:
        query = query.filter(BlogPost.is_featured == featured)
    
    # Only show published posts to public
    if not status:
        query = query.filter(BlogPost.status == BlogStatus.PUBLISHED)
    
    total = query.count()
    offset = (page - 1) * limit
    
    posts = query.order_by(
        desc(BlogPost.is_featured),
        desc(BlogPost.published_at)
    ).offset(offset).limit(limit).all()
    
    # Get comment counts
    for post in posts:
        post.comment_count = db.query(BlogComment).filter(
            BlogComment.post_id == post.id,
            BlogComment.is_approved == True,
            BlogComment.parent_id == None
        ).count()
    
    return {
        "items": posts,
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // limit if total > 0 else 0
    }

@router.get("/posts/{slug}", response_model=BlogPostDetailResponse)
def get_post(slug: str, db: Session = Depends(get_db)):
    """Get single blog post by slug"""
    post = db.query(BlogPost).filter(BlogPost.slug == slug).first()
    
    if not post:
        raise HTTPException(404, "Post not found")
    
    # Increment view count
    post.view_count += 1
    db.commit()
    
    # Get comments
    comments = db.query(BlogComment).filter(
        BlogComment.post_id == post.id,
        BlogComment.is_approved == True,
        BlogComment.parent_id == None
    ).order_by(BlogComment.created_at).all()
    
    post.comment_count = len(comments)
    post.comments = comments
    
    return post

@router.post("/posts", response_model=BlogPostResponse)
def create_post(data: BlogPostCreate, db: Session = Depends(get_db)):
    """Create new blog post"""
    slug = generate_slug(data.title)
    
    # Ensure unique slug
    counter = 1
    original_slug = slug
    while db.query(BlogPost).filter(BlogPost.slug == slug).first():
        slug = f"{original_slug}-{counter}"
        counter += 1
    
    post = BlogPost(
        title=data.title,
        slug=slug,
        excerpt=data.excerpt,
        content=data.content,
        featured_image=data.featured_image,
        meta_title=data.meta_title,
        meta_description=data.meta_description,
        meta_keywords=data.meta_keywords,
        author_name=data.author_name,
        author_email=data.author_email,
        author_bio=data.author_bio,
        category_id=data.category_id,
        tags=data.tags or [],
        is_featured=data.is_featured,
        status=data.status
    )
    
    if data.status == BlogStatus.PUBLISHED:
        post.published_at = datetime.now()
    
    db.add(post)
    db.commit()
    db.refresh(post)
    return post

@router.put("/posts/{post_id}", response_model=BlogPostResponse)
def update_post(post_id: int, data: BlogPostUpdate, db: Session = Depends(get_db)):
    """Update blog post"""
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        raise HTTPException(404, "Post not found")
    
    update_data = data.dict(exclude_unset=True)
    
    # Handle slug update if title changed
    if 'title' in update_data:
        slug = generate_slug(update_data['title'])
        counter = 1
        original_slug = slug
        while db.query(BlogPost).filter(
            BlogPost.slug == slug,
            BlogPost.id != post_id
        ).first():
            slug = f"{original_slug}-{counter}"
            counter += 1
        post.slug = slug
    
    # Handle status change
    if 'status' in update_data:
        if update_data['status'] == BlogStatus.PUBLISHED and post.status != BlogStatus.PUBLISHED:
            post.published_at = datetime.now()
    
    for key, value in update_data.items():
        if hasattr(post, key):
            setattr(post, key, value)
    
    db.commit()
    db.refresh(post)
    return post

@router.delete("/posts/{post_id}")
def delete_post(post_id: int, db: Session = Depends(get_db)):
    """Delete blog post"""
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        raise HTTPException(404, "Post not found")
    
    db.delete(post)
    db.commit()
    return {"message": "Post deleted successfully"}

# ===== Comments =====

@router.post("/comments", response_model=BlogCommentResponse)
def create_comment(data: BlogCommentCreate, db: Session = Depends(get_db)):
    """Create new comment"""
    # Check post exists
    post = db.query(BlogPost).filter(BlogPost.id == data.post_id).first()
    if not post:
        raise HTTPException(404, "Post not found")
    
    # Check parent comment if provided
    if data.parent_id:
        parent = db.query(BlogComment).filter(BlogComment.id == data.parent_id).first()
        if not parent:
            raise HTTPException(404, "Parent comment not found")
    
    # Auto-approve comments
    comment = BlogComment(
        post_id=data.post_id,
        author_name=data.author_name,
        author_email=data.author_email,
        author_website=data.author_website,
        content=data.content,
        parent_id=data.parent_id,
        is_approved=True,
        is_spam=False
    )
    
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment

@router.get("/posts/{post_id}/comments", response_model=list[BlogCommentResponse])
def get_post_comments(
    post_id: int,
    approved_only: bool = True,
    db: Session = Depends(get_db)
):
    """Get comments for a post"""
    query = db.query(BlogComment).filter(BlogComment.post_id == post_id)
    
    if approved_only:
        query = query.filter(BlogComment.is_approved == True)
    
    comments = query.filter(BlogComment.parent_id == None).order_by(
        BlogComment.created_at
    ).all()
    
    return comments