from pydantic import BaseModel
from datetime import date, time ,datetime

from typing import Optional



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


class BlogSchema(BaseModel):
    id: int
    name: str
    slug: Optional[str] = None
    collection_id: Optional[str] = None
    item_id: Optional[str] = None
    created_on: datetime
    updated_on: datetime
    published_on: datetime
    main_image: Optional[str] = None
    blog_post: str
    post_description: Optional[str] = None
    author_name: Optional[str] = None
    author_image: Optional[str] = None

    class Config:
        orm_mode = True
