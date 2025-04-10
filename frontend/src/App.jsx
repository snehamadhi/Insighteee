import React from "react";
import "./style.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Blog from "./Pages/Blog";
import Homecare from "./Pages/Homecare";
import ShadowTeaching from "./Pages/ShadowTeaching";
import Contacts from "./Pages/Contacts";

function App() {
  return (
<<<<<<< HEAD
    <div>
      <Home/>
      <About/>
      <Blog />
      <Homecare/>
      <ShadowTeaching/>
      <Contacts/>
=======
    <div className="App">
      <Navbar/>
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path='/blog' element={<Blog />}/>
      <Route path='/homecare' element={<Homecare />}/>
      <Route path='/shadow-teaching' element={<ShadowTeaching />}/>
      <Route path ='/contact-us' element={<Contacts />}/>
      </Routes>
>>>>>>> fe4347c7e9edb8f80d8709c7134ed95388997ff1
    </div>
  );
}

export default App;

