import React from "react";

const teachers = [
  {
    name: "Julianne Lee, BEd (primary/junior teacher)",
    title: "Literacy & Math Tutor (Dyslexia, Dyscalculia)",
    image: "path-to-image-1.jpg",
  },
  {
    name: "Mrs. Rachel",
    title: "M.S. Ed, Experienced Teacher, World Traveler, and...",
    image: "path-to-image-2.jpg",
    link: "#",
  },
  {
    name: "Teacher Tom Bickmore",
    title: "Your Rocket Science, STEM, & Historic Leadership",
    image: "path-to-image-3.jpg",
  },
  {
    name: "April Hutcheson (Ms. April)",
    title: "Academic meets Creative: An educator of many layers",
    image: "path-to-image-4.jpg",
  },
];

const TeacherCards = () => {
  return (
    <div className="text-center py-16 px-8 bg-gradient-to-r from-pink-200 via-purple-300 to pink-200">
      {/* Section Title */}
      <h2 className="text-4xl font-bold mb-12 text-white drop-shadow-lg">
        200+ Experienced Teachers
      </h2>

      {/* Cards Container */}
      <div className="flex flex-wrap justify-center gap-10">
        {teachers.map((teacher, index) => (
          <div
            key={index}
            className="w-80 bg-white shadow-2xl rounded-xl overflow-hidden p-6 text-center transition-transform transform hover:scale-105 hover:shadow-2xl"
          >
            {/* Teacher Image */}
            <div className="relative mx-auto w-32 h-32">
              <img
                src={teacher.image}
                alt={teacher.name}
                className="w-full h-full rounded-full object-cover shadow-md"
              />
            </div>

            {/* Teacher Info */}
            <div className="mt-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {teacher.name}
              </h3>
              {teacher.link ? (
                <a
                  href={teacher.link}
                  className="text-blue-600 text-lg font-medium hover:underline"
                >
                  {teacher.title}
                </a>
              ) : (
                <p className="text-gray-600 text-lg">{teacher.title}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeacherCards;
