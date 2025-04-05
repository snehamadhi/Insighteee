import React from 'react'
import {motion} from "framer-motion";
import Navbar from "../Components/Navbar.jsx"; 
import HeroSection from "../Components/HeroSection";
import ServicesSection from "../Components/ServicesSec";
import TeacherCards from "../Components/TeacherCard";
import Testimonials from "../Components/Testimonials";
import VideoTabs from "../Components/VideoTabs";
import ArticlesSection from "../Components/ArticleSection";
import ImpactStats from "../Components/ImpactStats";
import ExperienceInsight from "../Components/ExperienceSec";
import Footer from "../Components/Footer";
import "/src/style.css"; 

const Home = () => {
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
   <ArticlesSection/>
   <ImpactStats/>
   <ExperienceInsight/>
   <Footer/>
   </motion.div>
  )
}

export default Home
