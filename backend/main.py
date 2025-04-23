from fastapi import FastAPI,Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models import contactForm
from schemas import ContactUsCreate,ContactUs as ContactUsSchema

app=FastAPI()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/contact-us/", response_model=ContactUsSchema)
def create_contact_entry(data: ContactUsCreate, db: Session = Depends(get_db)):
    new_entry = contactForm(**data.dict())
    db.add(new_entry)
    db.commit()
    db.refresh(new_entry)
    return new_entry