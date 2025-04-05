import React from "react";
import { Sparkles } from "lucide-react";

const OurJourney = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#f8e6f3] via-[#e8ddf8] to-[#d7c7f7] py-32 px-6 md:px-24 text-purple-900 overflow-hidden">
      {/* Decorative Background Blobs */}
      <div className="absolute top-[-5rem] left-[-5rem] w-[25rem] h-[25rem] bg-[#f0b4d3] opacity-30 rounded-full blur-[140px] -z-10"></div>
      <div className="absolute bottom-[-5rem] right-[-5rem] w-[30rem] h-[30rem] bg-[#bfaef1] opacity-30 rounded-full blur-[140px] -z-10"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        {/* Left Content */}
        <div className="space-y-10">
          <div className="flex items-center gap-3">
            <Sparkles className="text-[#db5e9d] w-6 h-6" />
            <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#db5e9d] to-[#7b5fd9]">
              Our Journey
            </h2>
          </div>
          <div className="space-y-5 text-[#4a3b75] text-base md:text-lg leading-relaxed">
            <p>
              At Insighte, our journey began with a powerful mission: to support children with unique strengths in the places where they feel most comfortable—at home, online, and in school.
            </p>
            <p>
              From a small project in 2015, Insighte childcare became a movement that changed how Neurodiverse children are supported in mainstream schools and at homes.
            </p>
            <p>
              We recognized that many services focus on separate spaces like special schools, but we wanted to change that narrative. Over the years, we’ve empowered countless children to seamlessly integrate into regular schools and works with over 40+ schools.
            </p>
            <p>
              Our approach involves close collaboration with teachers and offering personalized support right in their own homes. Welcome to Insighte—a place where potential is unlocked, and comfort is nurtured.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-col sm:flex-row gap-6 sm:gap-8 text-center">
            <div className="flex-1 bg-white/80 backdrop-blur-md border border-purple-200 rounded-3xl py-10 px-8 shadow-xl">
              <p className="text-6xl font-extrabold text-[#db5e9d]">1,000+</p>
              <p className="text-md text-[#6b5ea5] font-semibold mt-2">Children supported</p>
            </div>
            <div className="flex-1 bg-white/80 backdrop-blur-md border border-purple-200 rounded-3xl py-10 px-8 shadow-xl">
              <p className="text-6xl font-extrabold text-[#db5e9d]">40,000+</p>
              <p className="text-md text-[#6b5ea5] font-semibold mt-2">Sessions</p>
            </div>
            <div className="flex-1 bg-white/80 backdrop-blur-md border border-purple-200 rounded-3xl py-10 px-8 shadow-xl">
              <p className="text-6xl font-extrabold text-[#db5e9d]">160+</p>
              <p className="text-md text-[#6b5ea5] font-semibold mt-2">Child care experts</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative rounded-xl overflow-hidden shadow-2xl transform hover:scale-[1.03] transition duration-500">
          <img
            src="/our-journey.jpg"
            alt="Our Team"
            className="w-full h-auto rounded-lg object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#d3bdf7]/30 to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default OurJourney;
