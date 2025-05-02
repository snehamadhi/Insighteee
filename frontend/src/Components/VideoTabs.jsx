import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const videoData = [
  {
    title: "Why Insighte?",
    description:
      "Insighte empowers children by offering tailored mental health support that respects their individuality and unique experiences. We believe that early, personalized care can reshape a child's developmental journey. Our team works collaboratively with caregivers and educators to ensure interventions are compassionate, practical, and rooted in real-world environments—whether at home, in the classroom, or online. By fostering emotional resilience and confidence, we help children thrive where they live and learn.",
  },
  {
    title: "Our Approach",
    description:
      "At Insighte, we follow a neuro-affirmative, child-centered approach that celebrates neurological differences rather than viewing them as deficits. Our work is deeply collaborative—we engage families, schools, and support networks to co-create meaningful care plans. These plans are built on the child's strengths, interests, and communication style. We aim to empower children to make choices, express themselves, and build autonomy in a nurturing and respectful environment.",
  },
  {
    title: "Our Workflow",
    description:
      "Our services begin with an in-depth consultation where we understand the child's background, current challenges, and family goals. Based on this, we craft a personalized plan that may include in-home therapeutic support, school-based interventions, and remote counseling. Every phase of the journey is supported by a dedicated care coordinator who ensures consistency, tracks progress, and adapts the plan as the child's needs evolve. Our goal is long-term impact, built on trust, transparency, and teamwork.",
  },
];

const VideoTabs = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-pink-300 via-purple-400 to-pink-300 flex flex-col justify-center items-center px-6 pt-4 pb-12">
      {/* Title */}
      <h2 className="text-8xl font-bold text-center text-white drop-shadow-lg mb-26 ">
        Insighte in Action
      </h2>

      <div className="max-w-7xl w-full flex flex-col md:flex-row gap-8 items-start">
        {/* Tab List */}
        <div className="w-full md:w-1/3 flex flex-col space-y-4">
          {videoData.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`p-5 text-left rounded-lg transition-all duration-300 transform ${
                activeIndex === index
                  ? "bg-yellow-500 text-black font-bold shadow-xl scale-105"
                  : "bg-white text-gray-900 hover:bg-gray-200 hover:scale-105"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Description Display with animation */}
        <div className="w-full md:w-2/3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white bg-opacity-90 rounded-xl shadow-2xl p-8 text-lg text-gray-800 leading-relaxed"
            >
              {videoData[activeIndex].description}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default VideoTabs;
