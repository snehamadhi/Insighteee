// import React from 'react';
// import { motion } from 'framer-motion';

// export default function ScheduleSession() {
//   return (
//     <motion.div
//       className="flex flex-col md:flex-row items-start justify-between min-h-screen px-6 md:px-20 py-16 bg-white"
//       initial={{ opacity: 0, y: 50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1 }}
//     >
//       {/* Left Text Section */}
//       <motion.div
//         className="md:w-1/2 mb-10 md:mb-0"
//         initial={{ x: -50, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 0.8 }}
//       >
//         <h1 className="text-4xl font-bold text-gray-900 mb-6">Schedule a Session</h1>
//         <p className="text-lg text-gray-600">
//           Choose a convenient date and time from your Insightian's schedule, confirm your booking,
//           and receive an email with your upcoming consultation details.
//         </p>
//       </motion.div>

//       {/* Right Appointment Card */}
//       <motion.div
//         className="bg-white rounded-2xl shadow-xl md:w-[400px] w-full p-6"
//         initial={{ x: 50, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 0.8 }}
//         whileHover={{ scale: 1.03, rotate: 1 }}
//       >
//         <h2 className="text-xl font-semibold mb-6">Appointment Details</h2>
//         
//         {/* Participants */}
//         <div className="flex items-center mb-4">
//           <img src="https://placehold.co/40x40?text=AS" alt="Arjun" className="rounded-full mr-3" />
//           <span className="text-gray-800 font-medium">Arjun Swain</span>
//         </div>
//         <div className="flex items-center mb-6">
//           <img src="https://placehold.co/40x40?text=AR" alt="Asha" className="rounded-full mr-3" />
//           <span className="text-gray-800 font-medium">Asha Rajan</span>
//         </div>

//         {/* Details */}
//         <div className="space-y-3 text-sm text-gray-600 mb-6">
//           <p><strong>Time</strong></p>
//           <p><strong>Date</strong></p>
//           <p><strong>Location</strong></p>
//         </div>

//         {/* Button */}
//         <motion.button
//           className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition duration-200"
//           whileTap={{ scale: 0.95 }}
//           whileHover={{ scale: 1.05 }}
//         >
//           Add to Calendar
//         </motion.button>
//       </motion.div>
//     </motion.div>
//   );
// }
