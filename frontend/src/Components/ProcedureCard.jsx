import React from "react";

export default function ChildPsychologistCard() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-white min-h-screen p-10">
      <div className="md:w-1/2">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          Find your child's champion
        </h1>
        <p className="text-lg text-gray-600">
          Browse Insighte's network of compassionate and affirmative practitioners, reviewing their expertise and specializations to find the ideal therapist for your unique needs.
        </p>
      </div>

      <div className="md:w-1/2 max-w-md bg-white rounded-3xl shadow-xl overflow-hidden">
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

          <button className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-xl transition duration-300">
            Shortlist
          </button>
        </div>
      </div>
    </div>
  );
}
