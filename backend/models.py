from sqlalchemy import Column, Integer, String, Date, Time, Text
from database import Base

class bookAppointment(Base):
    __tablename__ = 'book_appointment'
    id = Column(Integer,primary_key=True,index=True)
    name = Column(Text, index=True)
    phone_num = Column(Text, index=True)
    email = Column(Text, index=True)
    service = Column(Text, index=True)
    address = Column(Text, index=True)

class contactForm(Base):
    __tablename__ = 'contact_form'
    id = Column(Integer,primary_key=True,index=True)
    name = Column(Text, index=True)
    email = Column(Text, index=True)
    phone = Column(Text, index=True)
    message = Column(Text, index=True)

class Appointment(Base):
    __tablename__ = 'appointments'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    phone_num = Column(String)
    email = Column(String)
    # counsellorId = Column(Integer)
    counsellorName = Column(String)
    address = Column(String)
    date = Column(Date)
    time = Column(Time)
    