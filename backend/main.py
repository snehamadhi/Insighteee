from fastapi import FastAPI,Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models import contactForm, bookAppointment, Counsellor
from schemas import ContactUsCreate,ContactUs as ContactUsSchema
from schemas import BookAppointmentCreate, BookAppointment as AppointmentSchema
from schemas import CounsellorSchema
from fastapi.middleware.cors import CORSMiddleware

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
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

@app.get("/counsellors/",response_model = list[CounsellorSchema])
async def get_counsellor(db :Session = Depends(get_db)):
    counsellors = db.query(Counsellor).all()
    return counsellors