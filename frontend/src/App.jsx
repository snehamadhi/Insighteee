import "./style.css"; 
import {motion} from "framer-motion";
import Navbar from "./Components/Navbar"; 
import HeroSection from "./Components/HeroSection";


function App() {
  return (
    <motion.div
     initial={{ opacity: 0 }} // Start invisible
     animate={{ opacity: 1 }} // Fade in
    transition={{ duration: 1 }} // Smooth transition
    >
    <Navbar />
    <HeroSection />
    </motion.div>
   
  );
}

export default App;
