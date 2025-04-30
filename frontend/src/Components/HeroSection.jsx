import { motion } from "framer-motion"; // Import motion
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative flex items-center justify-between px-20 py-40
      bg-gradient-to-r from-pink-100 via-purple-300 to-pink-100 
      animate-gradientMove shadow-lg">
      
      {/* Left Side Content (Text) */}
      <motion.div
        className="max-w-lg space-y-6"
        initial={{ opacity: 0, y: 50 }} // Start lower and invisible
        animate={{ opacity: 1, y: 0 }} // Move up and fade in
        transition={{ duration: 1, ease: "easeOut" }} // Smooth effect
      >
        <h1 className="text-6xl font-extrabold text-gray-900 leading-snug">
          Your Child's <br /> Mental Health <br /> Companion
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          We meet you where you are. We believe finding care for your child
          should be simple. That's exactly what we have created - support that
          adapts to your child's needs, your routine, and your family's unique
          journey. Because care should be as seamless as love.
        </p>

        <button onClick={()=>navigate("/appform")} className="mt-6 bg-purple-600 text-white text-lg font-semibold px-8 py-3 rounded-full shadow-md 
          relative overflow-hidden transition-all duration-300 ease-in-out
          hover:scale-105 hover:shadow-xl active:scale-95 before:absolute before:inset-0 before:bg-white/20 before:opacity-0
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
          src="/assests/pic1.jpg" // Ensure correct path
          alt="Mental Health Support"
          className="rounded-3xl shadow-2xl w-[450px] h-auto object-cover"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
