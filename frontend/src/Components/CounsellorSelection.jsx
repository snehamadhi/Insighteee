import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const CounselorSelection = () => {
  const [counsellors, setCounsellors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      setCounsellors([
        {
          counsellorId: "1",
          name: "Pallavi Bhaskar",
          image: "/assests/Pallavi_Bhaskar.png",
          experience: "7+ years",
          shortBio:
            "Counselling Psychologist | NLP Life Coach | 400+ hours of experience in stress, trauma, relationships, and more.",
        },
        {
          counsellorId: "2",
          name: "Divya Dogra",
          image: "/assests/Divya_Dogra.png",
          experience: "3+ years",
          shortBio:
            "Expert in child & adult counseling | MA Psychology + BSc Nursing | ADHD, Autism, Marital therapy expert.",
        },
        {
          counsellorId: "3",
          name: "Harshita Lalwani",
          image: "/assests/Harshitha_Lalwani.png",
          experience: "2+ years",
          shortBio:
            "Child Therapist | MSc Counseling Psychology | Specializes in ADHD, Autism & School-based interventions.",
        },
      ]);
    }, 500);
  }, []);

  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-white">
      {/* Blurred background cloud */}
      <div className="absolute inset-0 backdrop-blur-xl bg-white/60 z-0 rounded-[3rem] shadow-inner"></div>

      <div className="relative z-10 max-w-7xl mx-auto text-center px-4">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-gray-900"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Choose Your{" "}
          <span className="bg-gradient-to-r from-[#cc66ff] to-[#9933ff] text-transparent bg-clip-text">
            Counsellor
          </span>
        </motion.h2>
        <motion.p
          className="text-lg text-gray-700 mt-4 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Discover professionals who truly understand your needs and can guide you empathetically.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 md:px-0">
          {counsellors.map((counsellor, index) => (
            <motion.div
              key={counsellor.counsellorId}
              className="bg-white rounded-3xl shadow-lg p-6 text-left hover:shadow-xl transition-transform transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index, duration: 0.6 }}
            >
              <img
                src={counsellor.image}
                alt={counsellor.name}
                className="w-full h-48 object-cover rounded-2xl mb-4"
              />
              <h3 className="text-xl font-bold text-purple-900">{counsellor.name}</h3>
              <p className="text-sm text-gray-500 mb-2">🕒 {counsellor.experience}</p>
              <p className="text-gray-700 text-sm">{counsellor.shortBio}</p>
            </motion.div>
          ))}
        </div>

        <motion.button
          onClick={() => navigate("/counsellors")}
          className="mt-12 px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 rounded-full shadow-md hover:shadow-xl transition-transform hover:scale-105"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          View Counsellors
        </motion.button>
      </div>
    </section>
  );
};

export default CounselorSelection;
