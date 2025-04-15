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

        <motion.div className="md:w-1/2 h-64 bg-gray-200 rounded-xl" variants={imageVariants}>
          {/* Replace this div with an <img> if you have an actual image */}
        </motion.div>
      </div>

      {/* --- Card 2 --- */}
      <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-10">
        <motion.div className="md:w-1/2" variants={textVariants}>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Empower your child with therapy that fits
          </h1>
          <p className="text-lg text-gray-600">
            Whether you're looking for play therapy, CBT, or family sessions, Insighte matches you with a therapist that aligns with your child’s personality, values, and growth needs.
          </p>
        </motion.div>

        <motion.div className="md:w-1/2 h-64 bg-gray-200 rounded-xl" variants={imageVariants}>
          {/* Replace this div with an <img> if you have an actual image */}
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

        <motion.div className="md:w-1/2 h-64 bg-gray-200 rounded-xl" variants={imageVariants}>
          {/* Replace this div with an <img> if you have an actual image of the right-hand card UI */}
        </motion.div>
      </div>

    </motion.div>
  );
}
