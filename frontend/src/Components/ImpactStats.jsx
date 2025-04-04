import React from "react";
import { motion } from "framer-motion";

const stats = [
  {
    percentage: "82%",
    text: "of our children are now progressing in mainstream schools",
    color: "bg-purple-500",
    height: "h-64",
  },
  {
    percentage: "65%",
    text: "of our children function independently after our intervention",
    color: "bg-teal-200",
    height: "h-40",
  },
  {
    percentage: "91%",
    text: "of our families recommend us",
    color: "bg-yellow-300",
    height: "h-24",
  },
];

const ImpactStats = () => {
  return (
    <section className="w-full px-8 md:px-16 py-16 flex flex-col md:flex-row items-center justify-between bg-white">
      <div className="md:w-1/2 text-left mb-10 md:mb-0">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Our <em className="italic">bio</em> social care model has impacted our children's lives
        </h2>
        <p className="mt-6 text-gray-600 text-lg">
          Upgrade to personalized care at Insighte, where we offer individualized attention to each child, designed to fit their unique learning style and your family's schedule.
        </p>
      </div>
      <div className="flex items-end gap-6 md:w-1/2">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`w-32 ${stat.height} ${stat.color} rounded-xl flex flex-col justify-end p-4 text-white text-center shadow-lg`}
          >
            <p className="text-xl font-bold">{stat.percentage}</p>
            <p className="text-sm font-medium leading-tight">{stat.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ImpactStats;
