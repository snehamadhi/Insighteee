import React from 'react'
import CounsellingHero from "../Components/CounsellingHero";
import ProcedureCard from "../Components/ProcedureCard";
import OurServices from '../Components/CounsellingSectionServices';
import Footer from '../Components/Footer';
import CounselorSelection from '../Components/CounsellorSelection';
import CounsellingTestimonials from '../Components/CounsellingTestimonials';
// import ProcedureCard2 from "../Components/ProcedureCard2";
// import ProcedureCard3 from "../Components/ProcedureCard3"; 


const Counselling = () => {
  return (
    <div>
      <CounsellingHero/>
      <CounselorSelection />
      <ProcedureCard/>
      {/* <ProcedureCard2/>
      <ProcedureCard3/> */}
      <OurServices />
      <CounsellingTestimonials />
      
      <Footer />
    </div>
  )
}

export default Counselling

