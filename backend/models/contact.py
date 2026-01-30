from pydantic import BaseModel, Field, EmailStr, validator
from typing import Optional, Literal
from datetime import datetime
import uuid


class ContactSubmission(BaseModel):
    """Contact form submission model"""
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=3, max_length=200)
    message: str = Field(..., min_length=10, max_length=5000)
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    status: Literal["unread", "read", "archived"] = "unread"
    ip_address: Optional[str] = None

    @validator('name', 'subject', 'message')
    def strip_whitespace(cls, v):
        """Remove leading/trailing whitespace"""
        return v.strip() if isinstance(v, str) else v

    class Config:
        json_schema_extra = {
            "example": {
                "name": "John Doe",
                "email": "john.doe@example.com",
                "subject": "Project Inquiry",
                "message": "I would like to discuss a potential project opportunity."
            }
        }


class ContactSubmissionCreate(BaseModel):
    """Model for creating a new contact submission"""
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=3, max_length=200)
    message: str = Field(..., min_length=10, max_length=5000)

    @validator('name', 'subject', 'message')
    def strip_whitespace(cls, v):
        return v.strip() if isinstance(v, str) else v


class ContactStatusUpdate(BaseModel):
    """Model for updating contact submission status"""
    status: Literal["unread", "read", "archived"]


class ContactSubmissionResponse(BaseModel):
    """Response model for contact submission"""
    success: bool
    message: str
    data: Optional[ContactSubmission] = None


class ContactListResponse(BaseModel):
    """Response model for listing contacts"""
    success: bool
    data: list[ContactSubmission]
    total: int
    page: int
