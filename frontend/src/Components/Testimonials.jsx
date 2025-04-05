import React, { useRef } from "react";

const testimonials = [
  {
    quote:
      "The flexibility of Outschool has been a game-changer. The instructors have a remarkable ability to make learning fun and interactive, keeping our child fully engaged throughout the lessons.",
    name: "Xaviera",
    role: "Parent",
    avatar: "https://via.placeholder.com/50?text=X", // Replace with actual images
    iconColor: "text-purple-700",
  },
  {
    quote:
      "Outschool has something for everyone. Whatever your kid's interest, there is likely an available class, a teacher willing to create something, or include it in an existing class.",
    name: "Amy",
    role: "Parent",
    avatar: "https://via.placeholder.com/50?text=A",
    iconColor: "text-pink-500",
  },
  {
    quote:
      "My daughter loves her Outschool classes and they are incredibly convenient for us as a homeschool family. The teachers are amazing!",
    name: "Audra",
    role: "Parent",
    avatar: "https://via.placeholder.com/50?text=A",
    iconColor: "text-blue-500",
  },
  {
    quote:
      "Variety of classes, expert teachers, classes for introverted students or students looking for social settings. Both core classes and fun electives.",
    name: "Shauna",
    role: "Parent",
    avatar: "https://via.placeholder.com/50?text=S",
    iconColor: "text-yellow-500",
  },
];

const Testimonials = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400; // Adjust this value for smoother scrolling
      if (direction === "left") {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="bg-gray-100 py-16 px-15">
      {/* Title */}
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-900">
        Trusted by 1+ million families
      </h2>

      {/* Carousel Container */}
      <div className="relative max-w-6xl mx-auto">
        {/* Testimonials Wrapper */}
        <div
          ref={scrollRef}
          className="flex overflow-x-scroll gap-6 px-6 scrollbar-hide scroll-smooth"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="min-w-[350px] max-w-sm bg-white text-gray-900 shadow-lg rounded-xl p-6 transition-transform duration-300 hover:scale-105"
            >
              {/* Quote Icon */}
              <div className={`text-3xl font-bold ${testimonial.iconColor}`}>
                &#8220;
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mt-2">{testimonial.quote}</p>

              {/* User Info */}
              <div className="flex items-center mt-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full mr-3"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => scroll("left")}
          className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white text-gray-800 p-3 shadow-lg rounded-full hidden md:block hover:bg-gray-200 transition-all"
        >
          &#8592;
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white text-gray-800 p-3 shadow-lg rounded-full hidden md:block hover:bg-gray-200 transition-all"
        >
          &#8594;
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
