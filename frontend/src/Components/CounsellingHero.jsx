// File: components/SafeSpaceSection.jsx

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function SafeSpaceSection() {
  const navigate = useNavigate();
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-tr from-pink-50 via-white to-purple-100 py-60 px-6 md:px-20">

      {/* Floating blurred blobs */}
      <div className="absolute w-[400px] h-[400px] bg-pink-300/30 rounded-full top-[-150px] left-[-100px] blur-3xl z-0" />
      <div className="absolute w-[300px] h-[300px] bg-purple-200/40 rounded-full bottom-[-100px] right-[-100px] blur-3xl z-0" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-20">

        {/* Text Area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
            Let’s Create a <br />
            <span className="bg-gradient-to-r from-purple-500 to-pink-400 text-transparent bg-clip-text">
              Safe Space
            </span>{" "}
            for You
          </h1>
          <p className="text-lg text-gray-600 max-w-xl">
            Together, we’ll build tools that help families and children connect,
            heal, and grow emotionally.
          </p>
          <div className="flex gap-4 mt-4">
            <button onClick={()=>navigate("/appform")} className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 font-semibold shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
              Book a Session
            </button>
            {/* <button className="rounded-full border border-purple-300 text-purple-700 px-6 py-3 font-medium hover:bg-purple-50 transition-all duration-300">
              Learn More
            </button> */}
          </div>
        </motion.div>

        {/* Glassy Image Card */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="rounded-[2rem] bg-white/30 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden max-w-md mx-auto">
            <img
              src="\assests\therapy.jpg"
              alt="Therapist session illustration"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Floating dots or shapes */}
          <div className="absolute -top-6 -left-6 w-8 h-8 bg-purple-300 rounded-full blur-md opacity-80" />
          <div className="absolute -bottom-6 -right-6 w-12 h-12 bg-pink-300 rounded-full blur-md opacity-60" />
        </motion.div>

      </div>

      {/* SVG Curve Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-full h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            d="M0,0V46.29c47.64,22.75,103.78,29,158.07,17.39
            c70.09-15.5,136-53.29,207-59.27
            c87.79-7.62,172.23,30.57,258.33,47.06
            c83.5,16,168.61,3.47,250.7-16.69
            C1020.11,14.46,1091.42-5.56,1160,1.33V0Z"
            opacity=".25"
            className="fill-pink-200"
          ></path>
        </svg>
      </div>
    </section>
  );
}
