import React, { useState } from "react";
import AboutUs from "../components/Aboutpg1"; 
import OurJourney from "../Components/OurJourney.jsx";
import CareApproach from "../Components/CareApproach.jsx";
import TeamSection from "../Components/TeamSection.jsx";
import ChildcareExpertsSection from "../Components/Childcaresec.jsx";
import MoreChildcareExpertsSection from "../Components/Morechildcaresec.jsx";
import Footer from "../Components/Footer.jsx";

const About = () => {
  const [viewAllExperts, setViewAllExperts] = useState(false);

  return (
    <div>
      <AboutUs />
      <OurJourney />
      <CareApproach />
      <TeamSection />

      {!viewAllExperts ? (
        <ChildcareExpertsSection onViewAll={() => setViewAllExperts(true)} />
      ) : (
        <MoreChildcareExpertsSection />
      )}

      <Footer />
    </div>
  );
};

export default About;
