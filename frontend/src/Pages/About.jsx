import React from "react";
import AboutUs from "../components/Aboutpg1"; // adjust path if needed
import OurJourney from "../Components/OurJourney.jsx";
import CareApproach from "../Components/CareApproach.jsx";
import TeamSection from "../Components/TeamSection.jsx";

const About = () => {
  return (
    <div>
      <AboutUs />
      <OurJourney/>
      <CareApproach />
      <TeamSection />
    </div>
  );
};

export default About;
