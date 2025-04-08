import React from "react";
import "./style.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Blog from "./Pages/Blog";
import Homecare from "./Pages/Homecare";
import ShadowTeaching from "./Pages/ShadowTeaching";

function App() {
  return (
    <div>
      <Home/>
      <About/>
      <Blog />
      <Homecare/>
      <ShadowTeaching/>
    </div>
  );
}

export default App;

