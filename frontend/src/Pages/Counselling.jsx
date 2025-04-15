import React from 'react'
import CounsellingHero from "../Components/CounsellingHero";
import ProcedureCard from "../Components/ProcedureCard";
import OurServices from '../Components/CounsellingSectionServices';
import Footer from '../Components/Footer';
// import ProcedureCard2 from "../Components/ProcedureCard2";
// import ProcedureCard3 from "../Components/ProcedureCard3"; 


const Counselling = () => {
  return (
    <div>
      <CounsellingHero/>
      <ProcedureCard/>
      {/* <ProcedureCard2/>
      <ProcedureCard3/> */}
      <OurServices />
      <Footer />
    </div>
  )
}

export default Counselling

