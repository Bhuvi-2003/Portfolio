# Backend Integration Contracts

## Overview
This document outlines the API contracts, data models, and integration plan for the portfolio backend.

## Current Mock Data (Frontend)
Located in `/app/frontend/src/mockData.js`:
- `personalInfo` - Personal details and contact info
- `aboutMe` - About section content
- `skills` - Categorized tech skills
- `projects` - Project portfolio items
- `experience` - Work experience timeline
- `certifications` - Professional certifications

## Backend Implementation Plan

### 1. Contact Form Submission

**Endpoint:** `POST /api/contact`

**Request Body:**
```json
{
  "name": "string (required)",
  "email": "string (required, valid email)",
  "subject": "string (required)",
  "message": "string (required)"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Message received successfully",
  "data": {
    "id": "string",
    "name": "string",
    "email": "string",
    "subject": "string",
    "message": "string",
    "timestamp": "ISO date string",
    "status": "unread"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Error message",
  "errors": ["validation error details"]
}
```

**MongoDB Collection:** `contacts`

**Schema:**
- `id` - Auto-generated UUID
- `name` - String (required)
- `email` - String (required, email validation)
- `subject` - String (required)
- `message` - String (required)
- `timestamp` - DateTime (auto-generated)
- `status` - String (default: "unread", options: "unread", "read", "archived")
- `ip_address` - String (optional, for spam prevention)

---

### 2. Get Contact Submissions (Admin)

**Endpoint:** `GET /api/contacts`

**Query Parameters:**
- `status` - Filter by status (optional)
- `limit` - Number of results (default: 50)
- `skip` - Pagination offset (default: 0)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "email": "string",
      "subject": "string",
      "message": "string",
      "timestamp": "ISO date string",
      "status": "string"
    }
  ],
  "total": 0,
  "page": 1
}
```

---

### 3. Update Contact Status (Admin)

**Endpoint:** `PATCH /api/contacts/:id`

**Request Body:**
```json
{
  "status": "read" | "unread" | "archived"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Status updated successfully",
  "data": {
    "id": "string",
    "status": "string"
  }
}
```

---

### 4. Email Notification (Future Enhancement)

**Configuration Required:**
- SendGrid API Key (to be added in `.env`)
- Email template for notifications
- Recipient email (portfolio owner)

**Environment Variables:**
```
SENDGRID_API_KEY=your_key_here
NOTIFICATION_EMAIL=your_email@example.com
```

**Implementation Notes:**
- Email sending will be implemented as an async operation
- Fallback: If email fails, submission still saved to DB
- Email template should include: sender name, email, subject, message, timestamp

---

## Frontend Integration

### ContactSection.jsx Changes

**Current Mock Implementation:**
```javascript
// TODO: Replace with actual API call
await new Promise(resolve => setTimeout(resolve, 1000));
```

**Updated Implementation:**
```javascript
const response = await axios.post(`${API}/contact`, formData);
if (response.data.success) {
  // Show success message
}
```

**API Configuration:**
```javascript
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
```

---

## Error Handling

### Frontend
- Network errors: "Unable to connect. Please try again."
- Validation errors: Display field-specific errors
- Server errors: "Something went wrong. Please try again later."

### Backend
- 400: Bad Request (validation errors)
- 500: Internal Server Error
- Rate limiting: 10 requests per minute per IP

---

## Testing Checklist

### Backend Tests
- [ ] POST /api/contact with valid data
- [ ] POST /api/contact with invalid email
- [ ] POST /api/contact with missing fields
- [ ] GET /api/contacts retrieves all submissions
- [ ] PATCH /api/contacts/:id updates status
- [ ] Rate limiting works correctly

### Integration Tests
- [ ] Form submission saves to database
- [ ] Success toast appears after submission
- [ ] Form resets after successful submission
- [ ] Error handling displays appropriate messages
- [ ] Multiple submissions from same user

---

## Security Considerations

1. **Input Validation:**
   - Sanitize all input fields
   - Validate email format
   - Limit message length (max 5000 chars)

2. **Rate Limiting:**
   - Implement per-IP rate limiting
   - Max 10 submissions per hour per IP

3. **Spam Prevention:**
   - Store IP addresses
   - Consider adding reCAPTCHA (future)

4. **CORS:**
   - Already configured for all origins
   - In production, restrict to specific domain

---

## Future Enhancements

1. **Email Notifications:**
   - Integrate SendGrid for instant email alerts
   - Email templates with branding

2. **Admin Dashboard:**
   - View all submissions
   - Mark as read/unread
   - Archive old messages
   - Export to CSV

3. **Analytics:**
   - Track submission patterns
   - Popular contact times
   - Subject categories

4. **Auto-Reply:**
   - Send confirmation email to submitter
   - "Thank you" message

---

## Implementation Priority

1. ✅ Contact form submission endpoint
2. ✅ MongoDB schema and model
3. ✅ Frontend integration
4. ⏳ Email notifications (requires API key)
5. ⏳ Admin endpoints
6. ⏳ Rate limiting
