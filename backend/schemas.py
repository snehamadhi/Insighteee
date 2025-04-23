from pydantic import BaseModel

class ContactUsCreate(BaseModel):
    Name: str
    email: str
    phone_num: str
    message: str

class ContactUs(ContactUsCreate):
    id: int
    class Config:
        orm_mode = True

class BookAppointmentCreate(BaseModel):
    name: str
    phone_num: str
    email: str
    service: str
    address: str

class BookAppointment(BookAppointmentCreate):
    id: int
    class Config:
        orm_mode = True

class CounsellorCreate(BaseModel):
    name: str
    qualifications: str
    experience: str
    short_bio: str
    long_bio: str
    concerns: str
    languages: str
    hobbies: str
    linkedin: str
    photo: str

class Counsellor(CounsellorCreate):
    id: int
    class Config:
        orm_mode = True
