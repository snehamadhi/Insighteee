import React from "react";
import { HeartHandshake, Globe, Lightbulb } from "lucide-react";

const CareApproach = () => {
  return (
    <section className="py-44 px-6 md:px-20 bg-gradient-to-b from-white via-pink-50 to-purple-50 text-center text-purple-900">
      <div className="max-w-4xl mx-auto mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
          Our Approach to Care
        </h2>
        <p className="text-lg md:text-xl text-purple-600">
          Building an Inclusive World together
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="bg-white rounded-3xl shadow-lg p-10 hover:shadow-2xl transition duration-300 border border-purple-100">
          <div className="flex items-center justify-center w-24 h-24 mx-auto rounded-full bg-purple-100 mb-6">
            <HeartHandshake className="text-pink-500 w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold mb-3">Child Centered</h3>
          <p className="text-purple-700 text-base leading-relaxed">
            We do not try to alter the child but make the world more inclusive
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-3xl shadow-lg p-10 hover:shadow-2xl transition duration-300 border border-purple-100">
          <div className="flex items-center justify-center w-24 h-24 mx-auto rounded-full bg-purple-100 mb-6">
            <Globe className="text-pink-500 w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold mb-3">Natural Environment</h3>
          <p className="text-purple-700 text-base leading-relaxed">
            The care should reach where the child is be it at home, in school or online
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-3xl shadow-lg p-10 hover:shadow-2xl transition duration-300 border border-purple-100">
          <div className="flex items-center justify-center w-24 h-24 mx-auto rounded-full bg-purple-100 mb-6">
            <Lightbulb className="text-pink-500 w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold mb-3">Innovative Care</h3>
          <p className="text-purple-700 text-base leading-relaxed">
            We put data and innovation at the centre of our care
          </p>
        </div>
      </div>
    </section>
  );
};

export default CareApproach;
