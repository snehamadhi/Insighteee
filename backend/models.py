from sqlalchemy import Column, Integer, String, Date, Time, Text
from database import Base
from datetime import datetime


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


from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime


class Blog(Base):
    __tablename__ = "blogs"

    id = Column(Integer, primary_key=True, index=True)  # serial
    name = Column(Text, nullable=False)  # blog title
    slug = Column(Text, nullable=True)
    collection_id = Column(Text, nullable=True)
    item_id = Column(Text, nullable=True)
    created_on = Column(DateTime, default=datetime.utcnow)
    updated_on = Column(DateTime, default=datetime.utcnow)
    published_on = Column(DateTime, default=datetime.utcnow)
    main_image = Column(Text, nullable=True)
    blog_post = Column(Text, nullable=False)  # full blog content
    post_description = Column(Text, nullable=True)
    author_name = Column(Text, nullable=True)
    author_image = Column(Text, nullable=True)

    