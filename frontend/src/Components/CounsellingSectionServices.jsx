import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const services = [
  {
    title: "Individual Counseling",
    emoji: "🧍‍♂️",
    description:
      "Personalized sessions to help navigate challenges and build resilience.",
  },
  {
    title: "Family & Group Counseling",
    emoji: "👨‍👩‍👧‍👦",
    description:
      "Improve communication and connection within families or groups.",
  },
  {
    title: "School-Based Counseling",
    emoji: "🏫",
    description:
      "Support for students to manage academic and social pressures.",
  },
  {
    title: "Strength Building Plan",
    emoji: "💪",
    description:
      "Tailored plans to build emotional and psychological strength.",
  },
  {
    title: "Gratitude Journaling",
    emoji: "📔",
    description:
      "Cultivate positivity and self-awareness through daily journaling.",
  },
  {
    title: "Mental Well-being Strategies",
    emoji: "🧠",
    description:
      "Tools to boost mental health and emotional balance.",
  },
];

// Repeat services to simulate infinite scroll
const repeatedServices = [...services, ...services];

export default function OurServices() {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const scrollInterval = setInterval(() => {
      if (!isPaused && scrollRef.current) {
        scrollRef.current.scrollLeft += 1;

        if (
          scrollRef.current.scrollLeft >=
          scrollRef.current.scrollWidth - scrollRef.current.clientWidth
        ) {
          scrollRef.current.scrollLeft = 0;
        }
      }
    }, 15);

    return () => clearInterval(scrollInterval);
  }, [isPaused]);

  const disableScroll = (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("wheel", disableScroll, { passive: false });
    }
    return () => {
      if (el) {
        el.removeEventListener("wheel", disableScroll);
      }
    };
  }, []);

  return (
    <motion.div
      className="bg-white py-20 px-6 md:px-16"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4"
        variants={cardVariants}
      >
        Our Services
      </motion.h2>
      <motion.p
        className="text-center text-gray-500 max-w-2xl mx-auto mb-10 text-lg"
        variants={cardVariants}
      >
        Compassionate support tailored to your needs. Helping you navigate life’s challenges with expert guidance.
      </motion.p>

      <div
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="flex overflow-x-auto space-x-8 scrollbar-hide px-12 pointer-events-none"
        style={{ scrollBehavior: "smooth" }}
      >
        {repeatedServices.map((service, idx) => (
          <motion.div
            key={idx}
            className="min-w-[320px] md:min-w-[420px] h-[340px] bg-purple-50 p-10 rounded-3xl shadow-md text-center flex flex-col justify-between pointer-events-auto"
            variants={cardVariants}
          >
            <div className="text-7xl mb-4">{service.emoji}</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600 text-lg">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
    
  );
}
