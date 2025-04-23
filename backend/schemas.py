from pydantic import BaseModel

class contactUs(BaseModel):
    id:int
    Name:str
    email:str
    phone_num:str
    message:str

    class Config:
        orm_mode = True

class bookAppointment(BaseModel):
    id :int
    name:str
    phone_num:str
    email :str
    service :str
    address :str

    class Config:
        orm_model = True  

class counsellors(BaseModel):
    id:int
    name :str
    qualifications :str
    experience :str
    short_bio :str
    long_bio:str
    concerns :str
    languages :str
    hobbies :str
    linkedin :str
    photo :str

    class Config:
        orm_model = True  
