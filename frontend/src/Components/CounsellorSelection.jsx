import React from "react";
import { useNavigate } from "react-router-dom";

const CounselorSelection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative h-96 overflow-hidden">
  {/* Blurred Overlay */}
  <div className="absolute inset-0 backdrop-blur-md bg-white/60 z-0"></div>

  {/* Content */}
  <div className="relative z-10 max-w-4xl mx-auto text-center px-4 py-20">
    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
      Choose Your{" "}
      <span className="bg-gradient-to-r from-[#cc66ff] to-[#9933ff] text-transparent bg-clip-text">
        Counsellor
      </span>
    </h2>
    <p className="text-lg text-gray-700 mt-4">
      Find the right expert who understands your needs and goals.
    </p>
    <button onClick={() => navigate("/counsellors")} className="mt-8 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full shadow-lg hover:opacity-90 transition">
      View Counsellors
    </button>
  </div>
</section>

  );
};

export default CounselorSelection;
