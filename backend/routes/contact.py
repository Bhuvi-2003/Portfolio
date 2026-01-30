from fastapi import APIRouter, HTTPException, Request
from models.contact import (
    ContactSubmission,
    ContactSubmissionCreate,
    ContactStatusUpdate,
    ContactSubmissionResponse,
    ContactListResponse
)
from motor.motor_asyncio import AsyncIOMotorClient
import os
from typing import Optional
import logging

logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

router = APIRouter(prefix="/api", tags=["contact"])


@router.post("/contact", response_model=ContactSubmissionResponse)
async def submit_contact_form(contact: ContactSubmissionCreate, request: Request):
    """
    Submit a contact form message.
    
    This endpoint receives contact form submissions and stores them in the database.
    Future enhancement: Send email notification to portfolio owner.
    """
    try:
        # Get client IP address for spam prevention
        client_ip = request.client.host
        
        # Create contact submission object
        contact_data = contact.dict()
        contact_submission = ContactSubmission(**contact_data, ip_address=client_ip)
        
        # Insert into database
        result = await db.contacts.insert_one(contact_submission.dict())
        
        if result.inserted_id:
            logger.info(f"Contact form submitted: {contact_submission.email} - {contact_submission.subject}")
            
            # TODO: Send email notification to portfolio owner
            # This requires SENDGRID_API_KEY in environment variables
            # await send_email_notification(contact_submission)
            
            return ContactSubmissionResponse(
                success=True,
                message="Thank you for your message! I'll get back to you soon.",
                data=contact_submission
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to save submission")
            
    except Exception as e:
        logger.error(f"Error submitting contact form: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="An error occurred while processing your request. Please try again."
        )


@router.get("/contacts", response_model=ContactListResponse)
async def get_contact_submissions(
    status: Optional[str] = None,
    limit: int = 50,
    skip: int = 0
):
    """
    Get all contact form submissions (Admin endpoint).
    
    Query parameters:
    - status: Filter by status (unread, read, archived)
    - limit: Number of results to return (default: 50)
    - skip: Number of results to skip for pagination (default: 0)
    """
    try:
        # Build query filter
        query = {}
        if status:
            query["status"] = status
        
        # Get total count
        total = await db.contacts.count_documents(query)
        
        # Get paginated results, sorted by timestamp (newest first)
        cursor = db.contacts.find(query).sort("timestamp", -1).skip(skip).limit(limit)
        contacts = await cursor.to_list(length=limit)
        
        # Convert to Pydantic models
        contact_list = [ContactSubmission(**contact) for contact in contacts]
        
        return ContactListResponse(
            success=True,
            data=contact_list,
            total=total,
            page=(skip // limit) + 1 if limit > 0 else 1
        )
        
    except Exception as e:
        logger.error(f"Error fetching contacts: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="An error occurred while fetching contacts."
        )


@router.patch("/contacts/{contact_id}", response_model=ContactSubmissionResponse)
async def update_contact_status(contact_id: str, update: ContactStatusUpdate):
    """
    Update contact submission status (Admin endpoint).
    
    Updates the status of a contact submission (unread, read, archived).
    """
    try:
        # Update the contact status
        result = await db.contacts.update_one(
            {"id": contact_id},
            {"$set": {"status": update.status}}
        )
        
        if result.modified_count == 0:
            raise HTTPException(status_code=404, detail="Contact not found")
        
        # Fetch updated contact
        updated_contact = await db.contacts.find_one({"id": contact_id})
        
        if updated_contact:
            return ContactSubmissionResponse(
                success=True,
                message="Status updated successfully",
                data=ContactSubmission(**updated_contact)
            )
        else:
            raise HTTPException(status_code=404, detail="Contact not found")
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating contact status: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="An error occurred while updating the status."
        )


@router.get("/contacts/{contact_id}", response_model=ContactSubmissionResponse)
async def get_contact_by_id(contact_id: str):
    """
    Get a specific contact submission by ID (Admin endpoint).
    """
    try:
        contact = await db.contacts.find_one({"id": contact_id})
        
        if not contact:
            raise HTTPException(status_code=404, detail="Contact not found")
        
        return ContactSubmissionResponse(
            success=True,
            message="Contact retrieved successfully",
            data=ContactSubmission(**contact)
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching contact: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="An error occurred while fetching the contact."
        )
