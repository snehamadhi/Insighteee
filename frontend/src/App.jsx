import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./style.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Blog from "./Pages/Blog";
import BlogDetail from "./Pages/BlogDetail"; 
import Homecare from "./Pages/Homecare";
import ShadowTeaching from "./Pages/ShadowTeaching";
import Contacts from "./Pages/Contacts";
import Navbar from "./Components/Navbar";
import Counselling from "./Pages/Counselling";
import AppForm from "./Pages/AppForm";
import Dashboard from "./Pages/Dashboard";
import ScrollToTop from "./Components/ScrollToTop";
import CounsellorPage from "./Pages/CounsellorPage";
import CounsellorBooking from "./Pages/CounsellorBooking";


function App() {
  const location = useLocation();

  // Hide navbar only on dashboard route
  const hideNavbar = location.pathname.startsWith("/dashboard");

  return (
    <>
      <div className="App">
        {!hideNavbar && <Navbar />}
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/blogs/:id" element={<BlogDetail />} />
          <Route path="/homecare" element={<Homecare />} />
          <Route path="/shadow-teaching" element={<ShadowTeaching />} />
          <Route path="/contact-us" element={<Contacts />} />
          <Route path="/counselling" element={<Counselling />} /> 
          <Route path="/appform" element={<AppForm />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="/counsellors" element={<CounsellorPage />} />
          <Route path="/counsellor-ap-form" element={<CounsellorBooking />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
