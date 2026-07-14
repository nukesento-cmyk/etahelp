# backend/app/schemas/blog.py
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List
from datetime import datetime
from enum import Enum

class BlogStatus(str, Enum):
    DRAFT = "draft"
    PUBLISHED = "published"
    ARCHIVED = "archived"

# Category Schemas
class BlogCategoryBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    description: Optional[str] = None

class BlogCategoryCreate(BlogCategoryBase):
    pass

class BlogCategoryResponse(BlogCategoryBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    slug: str
    created_at: datetime
    post_count: Optional[int] = 0

# Post Schemas
class BlogPostBase(BaseModel):
    title: str = Field(..., min_length=5, max_length=255)
    excerpt: Optional[str] = None
    content: str = Field(..., min_length=10)
    featured_image: Optional[str] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    meta_keywords: Optional[str] = None
    author_name: str = Field(..., min_length=2, max_length=100)
    author_email: Optional[EmailStr] = None
    author_bio: Optional[str] = None
    category_id: Optional[int] = None
    tags: Optional[List[str]] = None
    is_featured: bool = False

class BlogPostCreate(BlogPostBase):
    status: BlogStatus = BlogStatus.DRAFT

class BlogPostUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=5, max_length=255)
    excerpt: Optional[str] = None
    content: Optional[str] = Field(None, min_length=10)
    featured_image: Optional[str] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    meta_keywords: Optional[str] = None
    status: Optional[BlogStatus] = None
    author_name: Optional[str] = Field(None, min_length=2, max_length=100)
    author_email: Optional[EmailStr] = None
    author_bio: Optional[str] = None
    category_id: Optional[int] = None
    tags: Optional[List[str]] = None
    is_featured: Optional[bool] = None

class BlogPostResponse(BlogPostBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    slug: str
    status: BlogStatus
    published_at: Optional[datetime]
    view_count: int
    like_count: int
    share_count: int
    created_at: datetime
    updated_at: Optional[datetime]
    category: Optional[BlogCategoryResponse]
    comment_count: Optional[int] = 0

class BlogPostDetailResponse(BlogPostResponse):
    comments: Optional[List['BlogCommentResponse']] = None

# Comment Schemas
class BlogCommentBase(BaseModel):
    content: str = Field(..., min_length=2, max_length=2000)
    author_name: str = Field(..., min_length=2, max_length=100)
    author_email: EmailStr
    author_website: Optional[str] = None
    parent_id: Optional[int] = None

class BlogCommentCreate(BlogCommentBase):
    post_id: int

class BlogCommentResponse(BlogCommentBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    post_id: int
    is_approved: bool
    created_at: datetime
    replies: Optional[List['BlogCommentResponse']] = None

# Update forward references
BlogPostDetailResponse.model_rebuild()
BlogCommentResponse.model_rebuild()