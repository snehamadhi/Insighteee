import React from "react";
import "./style.css";
import {Routes,Route} from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Blog from "./Pages/Blog";
import Homecare from "./Pages/Homecare";
import ShadowTeaching from "./Pages/ShadowTeaching";
import Contacts from "./Pages/Contacts";
import Navbar from "./Components/Navbar";
function App() {
  return (
    <div className="App">
      <Navbar/>

      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Blog />
      <Homecare/>
      <ShadowTeaching/>
      <Contacts/>
      </Routes>
    </div>
  );
}

export default App;

