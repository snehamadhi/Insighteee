import React from "react";
import { motion } from "framer-motion";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function CombinedCards() {
  return (
    <motion.div
      className="flex flex-col gap-20 bg-white px-6 md:px-16 py-20"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >

      {/* --- Card 1 --- */}
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
  <motion.div className="md:w-1/2" variants={textVariants}>
    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
      Find your child's champion
    </h1>
    <p className="text-lg text-gray-600">
      Browse Insighte's network of compassionate and affirmative practitioners, reviewing their expertise and specializations to find the ideal therapist for your unique needs.
    </p>
  </motion.div>

  <motion.div className="md:w-1/2 flex justify-center" variants={imageVariants}>
    <div className="w-4/5 md:w-3/4">
      <img 
        src="\assests\servicecard1.png" 
        alt="Service Card" 
        className="w-full h-auto rounded-2xl object-cover"
      />
    </div>
  </motion.div>
</div>



      {/* --- Card 2 --- */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
  <motion.div className="md:w-1/2" variants={textVariants}>
    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
      Find your child's champion
    </h1>
    <p className="text-lg text-gray-600">
      Browse Insighte's network of compassionate and affirmative practitioners, reviewing their expertise and specializations to find the ideal therapist for your unique needs.
    </p>
  </motion.div>

  <motion.div className="md:w-1/2 flex justify-center" variants={imageVariants}>
    <div className="w-4/5 md:w-3/4">
      <img 
        src="\assests\servicecard2.png" 
        alt="Service Card 2" 
        className="w-full h-auto rounded-2xl object-cover"
      />
    </div>
  </motion.div>
</div>

      {/* --- Card 3 --- */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
  <motion.div className="md:w-1/2" variants={textVariants}>
    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
      Get a <br /> Strength Building plan
    </h1>
    <p className="text-lg text-gray-600">
      Collaborate with your therapist to create a tailored plan, addressing your needs and setting achievable goals to be your best version.
    </p>
  </motion.div>

  <motion.div className="md:w-1/2 flex justify-center" variants={imageVariants}>
    <div className="w-4/5 md:w-3/4">
      <img 
        src="\assests\servicecard3.png" 
        alt="Service Card 3" 
        className="w-full h-auto rounded-2xl object-cover" 
      />
    </div>
  </motion.div>
</div>


    </motion.div>
  );
}
