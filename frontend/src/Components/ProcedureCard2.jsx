// import React from "react";
// import { motion } from "framer-motion";

// export default function ScheduleSessionCard() {
//   return (
//     <motion.div
//       className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white min-h-screen p-10"
//       initial={{ opacity: 0, y: 50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1, ease: "easeOut" }}
//     >
//       <motion.div
//         className="md:w-1/2"
//         initial={{ x: -50, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//       >
//         <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
//           Schedule a Session
//         </h1>
//         <p className="text-lg text-gray-600">
//           Choose a convenient date and time from your Insightian's schedule,
//           confirm your booking, and receive an email with your upcoming
//           consultation details.
//         </p>
//       </motion.div>

//       <motion.div
//         className="md:w-1/2 max-w-md bg-white rounded-3xl shadow-xl overflow-hidden"
//         whileHover={{ scale: 1.05, rotate: 1 }}
//         transition={{ type: "spring", stiffness: 200 }}
//       >
//         <div className="bg-gray-100 p-4 rounded-t-3xl flex justify-end">
//           <div className="flex space-x-2">
//             <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
//             <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
//             <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
//           </div>
//         </div>

//         <div className="p-6">
//           <h2 className="text-xl font-semibold text-gray-800 mb-4">Appointment Details</h2>

//           <div className="flex items-center gap-4 mb-4">
//             <img
//               src="https://i.ibb.co/zR3zssR/avatar1.png"
//               alt="Arjun Swain"
//               className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
//             />
//             <span className="text-gray-800 font-medium">Arjun Swain</span>
//           </div>

//           <div className="flex items-center gap-4 mb-4">
//             <img
//               src="https://i.ibb.co/FXbW4Mf/avatar2.png"
//               alt="Asha Rajan"
//               className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
//             />
//             <span className="text-gray-800 font-medium">Asha Rajan</span>
//           </div>

//           <div className="mb-6 text-sm text-gray-600 space-y-2">
//             <div className="flex justify-between">
//               <span>Time</span>
//               <span className="bg-gray-200 rounded w-20 h-4"></span>
//             </div>
//             <div className="flex justify-between">
//               <span>Date</span>
//               <span className="bg-gray-200 rounded w-24 h-4"></span>
//             </div>
//             <div className="flex justify-between">
//               <span>Location</span>
//               <span className="bg-gray-200 rounded w-28 h-4"></span>
//             </div>
//           </div>

//           <motion.button
//             className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-xl"
//             whileTap={{ scale: 0.95 }}
//             whileHover={{ scale: 1.03 }}
//           >
//             Add to Calendar
//           </motion.button>
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }
