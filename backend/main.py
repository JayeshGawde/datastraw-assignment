from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid
import datetime

import models
import schemas
from database import engine, get_db

# Create all database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Ticket Management API")

# Setup CORS to allow React frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Change to frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Welcome to the Ticket Management API"}

# --- TICKETS ENDPOINTS ---

@app.post("/api/tickets", response_model=schemas.TicketCreateResponse)
def create_ticket(ticket: schemas.TicketCreate, db: Session = Depends(get_db)):
    random_id = uuid.uuid4().hex[:6].upper()
    ticket_id_str = f"TKT-{random_id}"
    
    db_ticket = models.Ticket(
        ticket_id=ticket_id_str,
        customer_name=ticket.customer_name,
        customer_email=ticket.customer_email,
        subject=ticket.subject,
        description=ticket.description,
        status="Open"
    )
    db.add(db_ticket)
    db.commit()
    db.refresh(db_ticket)
    return db_ticket

@app.get("/api/tickets", response_model=List[schemas.TicketListResponse])
def get_tickets(
    status: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(models.Ticket)
    
    if status:
        query = query.filter(models.Ticket.status == status)
        
    if search:
        search_filter = f"%{search}%"
        query = query.filter(
            (models.Ticket.customer_name.ilike(search_filter)) |
            (models.Ticket.customer_email.ilike(search_filter)) |
            (models.Ticket.subject.ilike(search_filter)) |
            (models.Ticket.ticket_id.ilike(search_filter)) |
            (models.Ticket.description.ilike(search_filter))
        )
        
    tickets = query.order_by(models.Ticket.created_at.desc()).all()
    return tickets

@app.get("/api/tickets/{ticket_id}", response_model=schemas.TicketDetailResponse)
def get_ticket(ticket_id: str, db: Session = Depends(get_db)):
    ticket = db.query(models.Ticket).filter(models.Ticket.ticket_id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    return ticket

@app.put("/api/tickets/{ticket_id}", response_model=schemas.TicketUpdateResponse)
def update_ticket(ticket_id: str, ticket_update: schemas.TicketUpdate, db: Session = Depends(get_db)):
    db_ticket = db.query(models.Ticket).filter(models.Ticket.ticket_id == ticket_id).first()
    if not db_ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
        
    if ticket_update.status:
        db_ticket.status = ticket_update.status
        
    if ticket_update.notes:
        new_note = models.Note(ticket_id=ticket_id, note_text=ticket_update.notes)
        db.add(new_note)
        
    db_ticket.updated_at = datetime.datetime.utcnow()
    db.commit()
    db.refresh(db_ticket)
    return {"success": True, "updated_at": db_ticket.updated_at}
