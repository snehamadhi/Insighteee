import React, { useState } from "react";

const videoData = [
  {
    title: "Preview a class",
    description: "Outschool teacher, Tammy, sparks creativity in the classroom during a live video class.",
    videoUrl: "https://www.youtube.com/embed/xyz123",
  },
  {
    title: "Reignite their love of learning",
    description: "See how Outschool classes inspire curiosity and engagement among students.",
    videoUrl: "https://www.youtube.com/embed/abc456",
  },
  {
    title: "Learn how Outschool works",
    description: "Discover how Outschool connects passionate teachers with eager learners worldwide.",
    videoUrl: "https://www.youtube.com/embed/def789",
  },
];

const VideoTabs = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="h-screen w-full bg-gradient-to-r from-pink-200 to-purple-400 flex justify-center items-center">
      <div className="max-w-7xl w-full mx-auto py-12 px-8 bg-white/20 backdrop-blur-lg text-white rounded-xl shadow-2xl">
        {/* Title */}
        <h2 className="text-5xl font-extrabold text-center mb-12">
          Outschool in Action
        </h2>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Tab List */}
          <div className="w-full md:w-1/3 flex flex-col space-y-4">
            {videoData.map((item, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`p-5 text-left rounded-lg transition-all duration-300 transform ${
                  activeIndex === index
                    ? "bg-yellow-500 text-black font-bold shadow-xl scale-105"
                    : "bg-white/30 text-white hover:bg-white/40 hover:scale-105"
                }`}
              >
                {item.title}
                {activeIndex === index && (
                  <p className="text-sm text-white mt-2">{item.description}</p>
                )}
              </button>
            ))}
          </div>

          {/* Video Display */}
          <div className="w-full md:w-2/3">
            <div className="relative w-full h-80 md:h-[450px] bg-gray-900 rounded-lg overflow-hidden shadow-xl">
              <iframe
                src={videoData[activeIndex].videoUrl}
                title="Outschool Video"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoTabs;
