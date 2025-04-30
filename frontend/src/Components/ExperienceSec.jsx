import { FaHandHoldingMedical, FaUserMd, FaHandsHelping } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const insights = [
  {
    icon: <FaHandHoldingMedical className="text-5xl text-gray-700" />,
    title: "Personalised Plans",
    description: "Each child receives a customized care plan and daily updates.",
  },
  {
    icon: <FaUserMd className="text-5xl text-gray-700" />,
    title: "Expert Team",
    description: "Our team consists of highly qualified mental health professionals with experience in child and adolescent care.",
  },
  {
    icon: <FaHandsHelping className="text-5xl text-gray-700" />,
    title: "Comprehensive Care",
    description: "From counseling and therapy to in-home care and school support, we offer a full spectrum of mental health services.",
  },
];

const ExperienceInsight = () => {
  const navigator = useNavigate();
  return (
    <section className="w-full px-6 md:px-16 py-12 bg-white">
      {/* Header */}
      <h3 className="text-lg text-gray-600 font-semibold italic">Experience Insight</h3>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 leading-snug">
        <span className="italic">Insight</span>e's child-centered and Neuro-affirmative approach put the child at its centre.
      </h2>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
        {insights.map((insight, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            {insight.icon}
            <h3 className="mt-4 text-xl font-semibold text-gray-900">{insight.title}</h3>
            <p className="text-gray-600 mt-2">{insight.description}</p>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-8 flex justify-center">
        <button onClick={()=>navigator("/appform")} className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full text-lg font-semibold hover:scale-105 transition-transform">
          Get Insighte
        </button>
      </div>
    </section>
  );
};

export default ExperienceInsight;
