import React from "react";
import { Routes,Route } from "react-router-dom";
import "./style.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Blog from "./Pages/Blog";
import Homecare from "./Pages/Homecare";
import ShadowTeaching from "./Pages/ShadowTeaching";
import Contacts from "./Pages/Contacts";
import Navbar from "./Components/Navbar";
import Counselling from "./Pages/Counselling";
import AppForm from "./Pages/AppForm";
// import Counselors from "./Pages/Counselors";

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path='/blogs' element={<Blog />}/>
      <Route path='/homecare' element={<Homecare />}/>
      <Route path='/shadow-teaching' element={<ShadowTeaching />}/>
      <Route path ='/contact-us' element={<Contacts />}/>
      <Route path='/counselling' element={<Counselling/>}/>
      {/* <Route path='/counselors' element={<Counselors/>}/> */}
      <Route path='/appform' element={<AppForm/>}/>
      </Routes>
    </div>
  );
}

export default App;

