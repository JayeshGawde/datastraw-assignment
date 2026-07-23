from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class TicketCreate(BaseModel):
    customer_name: str
    customer_email: str
    subject: str
    description: str

class TicketCreateResponse(BaseModel):
    ticket_id: str
    created_at: datetime
    class Config:
        from_attributes = True

class TicketListResponse(BaseModel):
    ticket_id: str
    customer_name: str
    subject: str
    status: str
    created_at: datetime
    class Config:
        from_attributes = True

class NoteResponse(BaseModel):
    note_text: str
    created_at: datetime
    class Config:
        from_attributes = True

class TicketDetailResponse(BaseModel):
    ticket_id: str
    customer_name: str
    customer_email: str
    subject: str
    description: str
    status: str
    notes: List[NoteResponse] = []
    class Config:
        from_attributes = True

class TicketUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None

class TicketUpdateResponse(BaseModel):
    success: bool
    updated_at: datetime
    class Config:
        from_attributes = True
