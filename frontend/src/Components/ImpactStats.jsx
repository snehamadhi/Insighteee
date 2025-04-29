import React from "react";

const stats = [
  { percentage: 82, text: "of our children are now progressing in mainstream schools", color: "bg-purple-500" },
  { percentage: 65, text: "of our children function independently after our intervention", color: "bg-teal-400" },
  { percentage: 91, text: "of our families recommend us", color: "bg-yellow-500" },
];

// Max percentage for scaling
const maxPercentage = Math.max(...stats.map(stat => stat.percentage));

const ImpactStats = () => {
  return (
    <section className="w-full px-8 md:px-20 py-20 flex flex-col md:flex-row items-center justify-between bg-white">
      {/* Left Text Content */}
      <div className="md:w-1/2 text-left mb-12 md:mb-0">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-snug">
          Our <em className="italic text-purple-700">bio</em> social care model has <br /> transformed children’s lives
        </h2>
        <p className="mt-6 text-gray-600 text-lg leading-relaxed">
          At Insighte, we offer <strong>personalized</strong> care, ensuring <strong>individualized</strong> attention to each child. 
          Our tailored programs fit their unique learning styles and your family's schedule, creating a supportive journey for their growth.
        </p>
      </div>

      {/* Right Impact Stats Bars */}
      <div className="flex items-end gap-10 md:w-1/2 justify-center">
        {stats.map((stat, index) => {
          // Calculate height dynamically (max height = 250px for 91%)
          const height = (stat.percentage / maxPercentage) * 250;

          return (
            <div
              key={index}
              className={`w-36 ${stat.color} rounded-2xl flex flex-col justify-end p-6 text-white text-center shadow-xl`}
              style={{ height: `${height}px` }} // Dynamic height applied here
            >
              <p className="text-2xl font-extrabold">{stat.percentage}%</p>
              <p className="text-sm font-medium leading-tight mt-2">{stat.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ImpactStats;
