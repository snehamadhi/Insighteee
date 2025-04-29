// src/Components/CounsellorCards.jsx
import React from "react";
import { motion } from "framer-motion";

const counsellors = [
  {
    name: "Pragya Nolakha",
    experience: "1+ years",
    price: 1200,
    expertise: ["Anxiety disorders", "Depressive disorders"],
    languages: ["English", "Hindi", "Rajasthani"],
    time: "Today, 04:30 PM",
    image: "https://via.placeholder.com/120",
  },
  {
    name: "Riyyan Farooq",
    experience: "2+ years",
    price: 1700,
    expertise: ["Anxiety disorders", "Depressive disorders"],
    languages: ["English", "Hindi", "Urdu", "Bengali", "Odia"],
    time: "Today, 04:30 PM",
    image: "https://via.placeholder.com/120",
  },
  {
    name: "Vidhi Sharma",
    experience: "2+ years",
    price: 1450,
    expertise: ["Anxiety disorders", "Relationship skills"],
    languages: ["English", "Hindi"],
    time: "Today, 04:30 PM",
    image: "https://via.placeholder.com/120",
  },
  {
    name: "Neha Nanda",
    experience: "2+ years",
    price: 1600,
    expertise: ["Anxiety disorders", "Depressive disorders"],
    languages: ["English", "Hindi", "Odia"],
    time: "Today, 04:30 PM",
    image: "https://via.placeholder.com/120",
  },
  {
    name: "Neha Nanda",
    experience: "2+ years",
    price: 1600,
    expertise: ["Anxiety disorders", "Depressive disorders"],
    languages: ["English", "Hindi", "Odia"],
    time: "Today, 04:30 PM",
    image: "https://via.placeholder.com/120",
  },
  {
    name: "Neha Nanda",
    experience: "2+ years",
    price: 1600,
    expertise: ["Anxiety disorders", "Depressive disorders"],
    languages: ["English", "Hindi", "Odia"],
    time: "Today, 04:30 PM",
    image: "https://via.placeholder.com/120",
  },
];

const CounsellorCards = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6 bg-pink-50 min-h-screen">
      {counsellors.map((counsellor, index) => (
        <motion.div
          key={index}
          className="bg-white rounded-xl shadow-lg p-5 flex flex-col justify-between transition-transform max-w-xs"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <img
              src={counsellor.image}
              alt={counsellor.name}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div>
              <h2 className="text-lg font-bold text-purple-800">{counsellor.name}</h2>
              <p className="text-sm text-gray-600">{counsellor.experience}</p>
              <p className="text-sm text-gray-600">
                Starts @ ₹{counsellor.price} for 50 mins
              </p>
            </div>
          </div>

          <div className="mb-3">
            <div className="flex flex-wrap gap-2 mb-2">
              {counsellor.expertise.map((item, i) => (
                <span
                  key={i}
                  className="bg-pink-100 text-xs px-2 py-1 rounded-full text-pink-800"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-700">
              Speaks: <span className="text-gray-900">{counsellor.languages.join(", ")}</span>
            </p>
           
          </div>
          <div className="mt-4 flex justify-end">
  <button className="px-4 py-2 bg-purple-600 text-white font-bold rounded hover:bg-purple-700 transition">
    BOOK NOW
  </button>
</div>
        </motion.div>
      ))}
    </div>
  );
};

export default CounsellorCards;
