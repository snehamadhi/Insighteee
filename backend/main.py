from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from fastapi.middleware.cors import CORSMiddleware

from database import SessionLocal, engine
import models
from models import contactForm, bookAppointment, Blog, Appointment
from schemas import (
    ContactUsCreate, ContactUs as ContactUsSchema,
    BookAppointmentCreate, BookAppointment as AppointmentSchema,
    AppointmentCreate, AppointmentResponse,
    BlogSchema
)

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # ✅ This is correct
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- ROUTES ---
@app.get('/')
def home():
    return 'Hello World'


@app.post("/book-counselling-appointment/", response_model=AppointmentResponse)
async def book_counselling_appointment(appointment: AppointmentCreate, db: Session = Depends(get_db)):
    db_appointment = Appointment(**appointment.dict())
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

@app.post("/contact-us/", response_model=ContactUsSchema)
async def create_contact_entry(data: ContactUsCreate, db: Session = Depends(get_db)):
    new_entry = contactForm(**data.dict())
    db.add(new_entry)
    db.commit()
    db.refresh(new_entry)
    return new_entry

@app.post("/book-appointment/", response_model=AppointmentSchema)
async def book_appointment(data: BookAppointmentCreate, db: Session = Depends(get_db)):
    new_entry = bookAppointment(**data.dict())
    db.add(new_entry)
    db.commit()
    db.refresh(new_entry)
    return new_entry

@app.get("/blog/{id}", response_model=BlogSchema)
def get_blog_by_id(id: int, db: Session = Depends(get_db)):
    blog = db.query(Blog).filter(Blog.id == id).first()
    if not blog:
        raise HTTPException(status_code=404, detail="Blog not found")
    return blog

@app.get("/blogs", response_model=List[BlogSchema])
def get_blogs(page: int = 1, db: Session = Depends(get_db)):
    # Limit to 9 blogs per page
    limit = 9
    offset = (page - 1) * limit
    
    # Query to get the blogs based on the page number
    blogs = db.query(Blog).order_by(Blog.id.asc()).offset(offset).limit(limit).all()
    
    return blogs