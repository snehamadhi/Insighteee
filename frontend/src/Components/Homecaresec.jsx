import React from "react";

const ChildcareHeroPage = () => {
  return (
    <div className="bg-gradient-to-b from-pink-100 via-purple-100 to-pink-50 min-h-screen">
      <div className="relative text-center py-36 px-8 bg-gradient-to-r from-pink-300 to-purple-400 rounded-b-[6rem] overflow-hidden shadow-2xl">
        {/* Decorative Blur Circles */}
        <div className="absolute w-96 h-96 bg-white opacity-20 rounded-full blur-[120px] top-10 left-10 z-0"></div>
        <div className="absolute w-80 h-80 bg-pink-200 opacity-30 rounded-full blur-[100px] bottom-0 right-10 z-0"></div>

        {/* Main Heading Section */}
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-8 leading-tight drop-shadow-2xl tracking-tight">
            Empowering Every <span className="text-yellow-200">Child</span>
          </h1>
          <p className="text-xl md:text-2xl text-white mb-12 drop-shadow-md font-medium">
            Therapy, support, and special education delivered right to your home.
          </p>
          <button className="bg-white text-pink-600 hover:bg-pink-200 hover:text-purple-700 font-semibold py-3 px-12 rounded-full shadow-xl transition duration-300 ease-in-out text-lg">
            Book a Session
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChildcareHeroPage;
