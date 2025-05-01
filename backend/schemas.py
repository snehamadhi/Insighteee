from pydantic import BaseModel
from datetime import date, time

class AppointmentBase(BaseModel):
    name: str
    phone_num: str
    email: str
    # counsellorId: int
    counsellorName: str
    address: str
    date: date
    time: time

    class Config:
        orm_mode = True

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentResponse(AppointmentBase):
    id: int

    class Config:
        orm_mode = True


class ContactUsCreate(BaseModel):
    name: str
    email: str
    phone: str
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

