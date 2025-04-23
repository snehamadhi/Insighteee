from sqlalchemy import Column, Integer, Text
from sqlalchemy.dialects.postgresql import ARRAY
from database import Base

class Counsellors(Base):
    __tablename__ = 'Counsellors'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(Text, index=True)
    qualifications = Column(Text, index=True)
    experience = Column(Text, index=True)
    short_bio = Column(Text, index=True)
    long_bio = Column(Text, index=True)
    concerns = Column(ARRAY(Text), index=True)   # ← FIXED
    languages = Column(ARRAY(Text), index=True)  # ← FIXED
    hobbies = Column(Text, index=True)
    linkedin = Column(Text, index=True)
    photo = Column(Text, index=True)

class bookAppointment(Base):
    __tablename__ = 'book_appointment'
    id = Column(Integer,primary_key=True,index=True)
    name = Column(Text, index=True)
    phone_num = Column(Text, index=True)
    email = Column(Text, index=True)
    service = Column(ARRAY(text), index=True)
    address = Column(Text, index=True)

class contactform(Base):
    __tablename__ = 'contact_form'
    id = Column(Integer,primary_key=True,index=True)
    Name = Column(Text, index=True)
    email = Column(Text, index=True)
    phone_num = Column(Text, index=True)
    message = Column(Text, index=True)