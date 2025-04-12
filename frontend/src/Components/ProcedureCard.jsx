import React from "react";
import { motion } from "framer-motion";

export default function CombinedCards() {
  return (
    <div className="flex flex-col gap-20 bg-white px-6 md:px-16 py-20">

      {/* --- Card 1: Find Your Child's Champion --- */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex flex-col md:flex-row items-center justify-between gap-10"
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Find your child's champion
          </h1>
          <p className="text-lg text-gray-600">
            Browse Insighte's network of compassionate and affirmative practitioners, reviewing their expertise and specializations to find the ideal therapist for your unique needs.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
          whileHover={{ scale: 1.02 }}
          className="md:w-1/2 max-w-md bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="bg-gray-100 p-4 rounded-t-3xl flex justify-end">
            <div className="flex space-x-2">
              <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
              <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
              <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://via.placeholder.com/64"
                alt="Nikita Nath"
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
              />
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Nikita Nath</h2>
                <p className="italic text-gray-500">Child Psychologist</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-semibold text-gray-700">Rating (4.97)</p>
              <div className="flex items-center mt-1 text-yellow-400 text-lg">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">About</p>
              <div className="space-y-2">
                <div className="w-full h-3 bg-gray-100 rounded-full"></div>
                <div className="w-5/6 h-3 bg-gray-100 rounded-full"></div>
                <div className="w-3/4 h-3 bg-gray-100 rounded-full"></div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-xl transition duration-300"
            >
              Shortlist
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* --- Card 2: Schedule a Session (Older Style) --- */}
      <motion.div
        className="flex flex-col md:flex-row items-center justify-between gap-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.div
          className="md:w-1/2"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Schedule a Session
          </h1>
          <p className="text-lg text-gray-600">
            Choose a convenient date and time from your Insightian's schedule,
            confirm your booking, and receive an email with your upcoming
            consultation details.
          </p>
        </motion.div>

        <motion.div
          className="md:w-1/2 max-w-md bg-white rounded-3xl shadow-xl overflow-hidden"
          whileHover={{ scale: 1.05, rotate: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="bg-gray-100 p-4 rounded-t-3xl flex justify-end">
            <div className="flex space-x-2">
              <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
              <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
              <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
            </div>
          </div>

          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Appointment Details</h2>

            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://i.ibb.co/zR3zssR/avatar1.png"
                alt="Arjun Swain"
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
              />
              <span className="text-gray-800 font-medium">Arjun Swain</span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://i.ibb.co/FXbW4Mf/avatar2.png"
                alt="Asha Rajan"
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
              />
              <span className="text-gray-800 font-medium">Asha Rajan</span>
            </div>

            <div className="mb-6 text-sm text-gray-600 space-y-2">
              <div className="flex justify-between">
                <span>Time</span>
                <span className="bg-gray-200 rounded w-20 h-4"></span>
              </div>
              <div className="flex justify-between">
                <span>Date</span>
                <span className="bg-gray-200 rounded w-24 h-4"></span>
              </div>
              <div className="flex justify-between">
                <span>Location</span>
                <span className="bg-gray-200 rounded w-28 h-4"></span>
              </div>
            </div>

            <motion.button
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-xl"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
            >
              Add to Calendar
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* --- Card 3: ScheduleSession (Your New Layout) --- */}
      <motion.div
        className="flex flex-col md:flex-row items-start justify-between min-h-screen px-6 md:px-20 py-16 bg-white"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="md:w-1/2 mb-10 md:mb-0"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Schedule a Session</h1>
          <p className="text-lg text-gray-600">
            Choose a convenient date and time from your Insightian's schedule, confirm your booking,
            and receive an email with your upcoming consultation details.
          </p>
        </motion.div>

        <motion.div
          className="bg-white rounded-2xl shadow-xl md:w-[400px] w-full p-6"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.03, rotate: 1 }}
        >
          <h2 className="text-xl font-semibold mb-6">Appointment Details</h2>

          <div className="flex items-center mb-4">
            <img src="https://placehold.co/40x40?text=AS" alt="Arjun" className="rounded-full mr-3" />
            <span className="text-gray-800 font-medium">Arjun Swain</span>
          </div>
          <div className="flex items-center mb-6">
            <img src="https://placehold.co/40x40?text=AR" alt="Asha" className="rounded-full mr-3" />
            <span className="text-gray-800 font-medium">Asha Rajan</span>
          </div>

          <div className="space-y-3 text-sm text-gray-600 mb-6">
            <p><strong>Time</strong></p>
            <p><strong>Date</strong></p>
            <p><strong>Location</strong></p>
          </div>

          <motion.button
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition duration-200"
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
          >
            Add to Calendar
          </motion.button>
        </motion.div>
      </motion.div>

    </div>
  );
}
