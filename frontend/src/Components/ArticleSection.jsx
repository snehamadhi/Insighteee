import { useState } from "react";

const ArticlesSection = () => {
  return (
    <section className="w-full px-8 md:px-24 py-20 bg-white text-gray-800 relative rounded-xl overflow-hidden">
      <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-8">Try out Suzu AI</h2>
        <p className="text-lg md:text-xl mb-8 max-w-3xl">
          Discover the power of Suzu AI, your intelligent assistant. Start chatting now and experience how it can help with your journey. Suzu AI is here to provide you with personalized solutions and support, making your experience better every day.
        </p>
        
        <div className="relative mb-12">
          {/* Graphics / Illustration */}
          {/* <img
            src="/assests/suzu-ai-illustration.png" // You can add a relevant graphic/illustration for Suzu AI
            alt="Suzu AI"
            className="w-full h-auto max-w-xl mx-auto rounded-lg shadow-2xl"
          /> */}
        </div>

        {/* Call to Action Button */}
        <a href="https://insighte.eastus.cloudapp.azure.com/" target="_blank" rel="noopener noreferrer">
          <button className="bg-blue-700 text-white px-10 py-4 rounded-full font-semibold text-xl transition-transform duration-300 hover:scale-105 active:scale-95 shadow-2xl">
            Start Chatting with Suzu AI
          </button>
        </a>
      </div>
    </section>
  );
};

export default ArticlesSection;
