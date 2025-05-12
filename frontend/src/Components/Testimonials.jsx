import React, { useEffect, useRef } from "react";

const testimonials = [
  {
    quote:
    "We started working with Insighte 3 months ago after Aadya went through a cochlear implant surgery. The last few months have been extremely productive and filled with aha moments for Aadya and us. She's been able to quickly catch up on concepts and ideas that were inaccessible to her so far.",
    name: "Sameera",
    role: "Parent",
    iconColor: "text-purple-700",
    image: "/assests/girlpic.png",
  },
  {
    quote:
      "I have been in association with Insighte for almost 5 to 6 years now. I am very satisfied with them, they have provided very good special educators for my son. Kavita has been teaching my son from August 2021 . He has improved a lot with her teaching , she’s a very patient and dedicated teacher.My son is very comfortable learning with her.",
    name: "Mohana Rakesh",
    role: "Parent",
    iconColor: "text-pink-500",
    image: "/assests/girl2.png",
  },
  {
    quote:
      "Kavitha is on time to class, she is able to handle my child attention issues with different activities. She has made improvements in Soorya’s learning. She is Good and energetic. We are so happy with the support we received from Kavitha and Insighte",
    name: "Vinaya",
    role: "Parent",
    iconColor: "text-blue-500",
    image: "/assests/girl3.png",
  },
  {
    quote:
      "The Insighte team is doing great work for inclusion of special children in a regular school setup . All their shadow teachers are qualified, trained well and patient with kids. Particularly Ms.Sirisha H S , who shadowed my son Arjun had a lot of patience. If some strategy didn't work , she would try for new strategies.I feel my son is very safe with her . In a world of unknowns she has been a great emotional and physical support for him .",
    name: "Sudha",
    role: "Parent",
    iconColor: "text-yellow-500",
    image: "/assests/girl4.png",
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
               <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover mr-3"
              />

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
