from fastapi import FastAPI

app=FastAPI()
@app.post('/contact-us')
def contactform(name:str,email:str,phone_num:int,message:str):
    pass
    