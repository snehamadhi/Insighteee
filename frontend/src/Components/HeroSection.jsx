import { motion } from "framer-motion"; // Import motion

const HeroSection = () => {
  return (
    <section className="flex items-center justify-between px-16 py-20">
      {/* Left Side Content (Text) */}
      <motion.div
        className="max-w-lg"
        initial={{ opacity: 0, y: 50 }} // Start lower and invisible
        animate={{ opacity: 1, y: 0 }} // Move up and fade in
        transition={{ duration: 1, ease: "easeOut" }} // Smooth effect
      >
        <h1 className="text-5xl font-bold text-gray-900 leading-tight">
          Your child's <br /> mental health <br /> companion
        </h1>
        <p className="text-lg text-gray-600 mt-4">
          We meet you where you are. We believe finding care for your child
          should be simple. That's exactly what we have created - support that
          adapts to your child's needs, your routine, and your family's unique
          journey. Because care should be as seamless as love.
        </p>

        <button className="mt-6 bg-purple-500 text-white text-lg font-semibold px-6 py-3 rounded-full shadow-md 
        relative overflow-hidden transition-all duration-300 ease-in-out
        hover:scale-105 hover:shadow-lg active:scale-95 before:absolute before:inset-0 before:bg-white/20 before:opacity-0
        before:transition-opacity before:duration-300 hover:before:opacity-100">
          Get Insighte
        </button>
      </motion.div>

      {/* Right Side (Image) */}
      <motion.div
        className="w-1/2 flex justify-end"
        initial={{ opacity: 0, x: 50 }} // Start off to the right
        animate={{ opacity: 1, x: 0 }} // Move in and fade in
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }} // Delay for smoother effect
      >
        <img
          src="C:\Users\sneha\Desktop\spot\Insighte\frontend\public\assests\pic1.jpg" // Replace with actual image URL
          alt="Mental Health Support"
          className="rounded-xl shadow-lg"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
