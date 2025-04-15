import React from "react";

const AboutUs = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-200 to-purple-300 py-62 px-6 md:px-20 text-purple-900">
      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-300 opacity-30 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-300 opacity-30 rounded-full blur-[120px] -z-10"></div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left Side Content */}
        <div className="space-y-6">
          <h2 className="text-5xl font-extrabold tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
            About Us
          </h2>
          <p className="text-lg md:text-xl text-purple-700 leading-relaxed max-w-lg">
            Our vision is to unlock endless possibilities for children to live vibrant, fulfilled lives filled with joy, creativity, and growth.
          </p>
          <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 transition px-8 py-3 rounded-full shadow-md text-white font-semibold">
            Contact Us
          </button>
        </div>

        {/* Right Side Illustration */}
        <div className="relative">
          <div className="rounded-xl backdrop-blur-lg ">
            <img
<<<<<<< HEAD
              src="assests/aboutus.jpg"
=======
              src="/assests/about.png"
>>>>>>> 9b68cc1030090729766b4ed7d18807c15a9a82a6
              alt="About Us"
              className="w-full max-w-7xl mx-auto rounded-lg"
            />
          </div>
          <div className="absolute -top-16 -left-16 w-40 h-40 bg-pink-200 opacity-40 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-10 -right-10 w-52 h-52 bg-purple-200 opacity-40 blur-3xl rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
