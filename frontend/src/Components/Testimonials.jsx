import React, { useEffect, useRef } from "react";

const testimonials = [
  {
    quote:
      "The flexibility of Outschool has been a game-changer. The instructors have a remarkable ability to make learning fun and interactive, keeping our child fully engaged throughout the lessons.",
    name: "Xaviera",
    role: "Parent",
    iconColor: "text-purple-700",
  },
  {
    quote:
      "Outschool has something for everyone. Whatever your kid's interest, there is likely an available class, a teacher willing to create something, or include it in an existing class.",
    name: "Amy",
    role: "Parent",
    iconColor: "text-pink-500",
  },
  {
    quote:
      "My daughter loves her Outschool classes and they are incredibly convenient for us as a homeschool family. The teachers are amazing!",
    name: "Audra",
    role: "Parent",
    iconColor: "text-blue-500",
  },
  {
    quote:
      "Variety of classes, expert teachers, classes for introverted students or students looking for social settings. Both core classes and fun electives.",
    name: "Shauna",
    role: "Parent",
    iconColor: "text-yellow-500",
  },
];

const Testimonials = () => {
  const scrollRef = useRef(null);
  const intervalRef = useRef(null);

  const startScroll = () => {
    intervalRef.current = setInterval(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollLeft += 1;

        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        if (scrollLeft >= scrollWidth / 2) {
          scrollRef.current.scrollLeft = 0;
        }
      }
    }, 20);
  };

  useEffect(() => {
    startScroll();
    return () => clearInterval(intervalRef.current);
  }, []);

  const pauseScroll = () => clearInterval(intervalRef.current);
  const resumeScroll = () => startScroll();

  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="bg-gray-100 py-16 px-15">
      {/* Title */}
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-900">
        Trusted by 200+ families
      </h2>

      {/* Carousel Container */}
      <div className="relative max-w-6xl mx-auto">
        {/* Testimonials Wrapper */}
        <div
          ref={scrollRef}
          onMouseEnter={pauseScroll}
          onMouseLeave={resumeScroll}
          className="flex overflow-x-scroll gap-6 px-6 scrollbar-hide scroll-smooth"
        >
          {duplicatedTestimonials.map((testimonial, index) => (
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
                <div className="w-10 h-10 bg-gray-300 rounded-full mr-3" />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
