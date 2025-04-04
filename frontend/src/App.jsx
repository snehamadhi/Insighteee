import "./style.css"; 
import {motion} from "framer-motion";
import Navbar from "./Components/Navbar"; 
import HeroSection from "./Components/HeroSection";
import ServicesSection from "./Components/ServicesSec";
import TeacherCards from "./Components/TeacherCard";
import Testimonials from "./Components/Testimonials";
import VideoTabs from "./Components/VideoTabs";

function App() {
  return (
    <motion.div
     initial={{ opacity: 0 }} // Start invisible
     animate={{ opacity: 1 }} // Fade in
    transition={{ duration: 1 }} // Smooth transition
    >
    <Navbar />
    <HeroSection />
    <ServicesSection/>
    <TeacherCards />
    <Testimonials />
    <VideoTabs />
    </motion.div>
   
   
  );
}

export default App;
