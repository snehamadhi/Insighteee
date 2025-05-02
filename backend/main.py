from fastapi import FastAPI,Depends
from sqlalchemy.orm import Session
from database import SessionLocal,engine
from models import contactForm, bookAppointment
from schemas import ContactUsCreate,ContactUs as ContactUsSchema
from schemas import BookAppointmentCreate, BookAppointment as AppointmentSchema
from schemas import AppointmentCreate, AppointmentResponse
from fastapi.middleware.cors import CORSMiddleware
import models 
import httpx


app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://insighte-40e06.web.app/"],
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

# Create the tables in the database (run this once)
@app.on_event("startup")
def create_tables():
    models.Base.metadata.create_all(bind=engine)

# Route to book an appointment
@app.post("/book-counselling-appointment/", response_model=AppointmentResponse)
async def book_appointment(appointment: AppointmentCreate, db: Session = Depends(get_db)):
    db_appointment = models.Appointment(
        name=appointment.name,
        phone_num=appointment.phone_num,
        email=appointment.email,
        counsellorName=appointment.counsellorName,
        address=appointment.address,
        date=appointment.date,
        time=appointment.time
    )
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

@app.post("/book-appointment/",response_model=AppointmentSchema)
async def book_appointment(data: BookAppointmentCreate, db: Session = Depends(get_db)):
    new_entry = bookAppointment(**data.dict())
    db.add(new_entry)
    db.commit()
    db.refresh(new_entry)
    return new_entry
