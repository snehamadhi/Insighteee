import React from "react";

const teachers = [
  {
    name: "ABHIRAM GOOTY",
    title: "Literacy & Math Tutor (Dyslexia, Dyscalculia)",
    image: "/assests/abhi.jpeg",
  },
  {
    name: "Mrs. Rachel",
    title: "M.S. Ed, Experienced Teacher, World Traveler, and...",
    image: "/assets/image2.jpeg",
    link: "#",
  },
  {
    name: "Teacher Tom Bickmore",
    title: "Your Rocket Science, STEM, & Historic Leadership",
    image: "/assets/image3.jpeg",
  },
  {
    name: "April Hutcheson (Ms. April)",
    title: "Academic meets Creative: An educator of many layers",
    image: "/assets/image4.jpeg",
  },
];

const TeacherCards = () => {
  return (
    <div className="text-center py-20 px-6 bg-gradient-to-r from-pink-200 via-purple-300 to-pink-200">
      <h2 className="text-4xl font-bold mb-14 text-gray-900 drop-shadow-sm">150+ Experienced Therapists</h2>
      <div className="flex flex-wrap justify-center gap-10">
        {teachers.map((teacher, index) => (
          <div key={index} className="w-72 bg-white shadow-xl rounded-2xl overflow-hidden p-6 text-center hover:scale-105 transition-transform duration-300">
            <div className="mx-auto w-36 h-36 rounded-full overflow-hidden border-4 border-purple-200 shadow-md">
              <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover" />
            </div>
            <div className="mt-5">
              <h3 className="text-lg font-semibold text-gray-800 leading-tight">{teacher.name}</h3>
              {teacher.link ? (
                <a href={teacher.link} className="text-purple-600 text-sm mt-1 inline-block hover:underline">{teacher.title}</a>
              ) : (
                <p className="text-gray-600 text-sm mt-1">{teacher.title}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeacherCards;
