import React from "react";

const TeamSection = () => {
  const team = [
    {
      name: "Midhun Noble",
      role: "Co Founder",
      image: "/assests/midhun.jpg",
      email: "mailto:midhun@example.com",
      profile: "https://www.linkedin.com/in/midhunnoble/",
    },
    {
      name: "Dr Bindiya Shajith",
      role: "Head of Programs",
      image: "/assests/bindhiya.jpg",
      email: "mailto:bindiya@example.com",
      profile: "https://teacch.com/directory/bindiya-shajith/",
    },
    {
      name: "Meghana Ravikumar",
      role: "Head of Operations",
      image: "/assests/meghana.jpg",
      email: "mailto:riya@example.com",
      profile: "https://www.linkedin.com/in/meghana-ravikumar-056a00185/",
    },
    {
      name: "Navya Bachanna",
      role: "HR Manager & Child Psychologist",
      image: "/assests/navya.jpg",
      email: "mailto:aarav@example.com",
      profile: "https://www.linkedin.com/in/navya-bachanna-a1b532260/",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#f0f4ff] px-6 md:px-16">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#1f1147] mb-3">
          Meet Our Team
        </h2>
        <p className="text-lg text-gray-500">
          Passionate minds building a more inclusive world
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 xl:gap-6 justify-center">
        {team.map((member, index) => (
          <div
            key={index}
            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300 hover:-translate-y-1 transform"
          >
            <img
              src={member.image}
              alt={member.name}
              className={`w-48 h-48 rounded-2xl object-cover mb-4 shadow-md border-4 border-white transition-transform duration-300 hover:scale-105 ${
                member.name === "Navya Bachanna" ? "object-[center_-20px]" : ""
              }`}
            />

            <h3 className="text-lg font-bold text-[#1f1147] mb-1">
              {member.name}
            </h3>
            <p className="uppercase text-xs text-[#7e7e7e] mb-4 tracking-wide">
              {member.role}
            </p>

            <div className="flex gap-4 mt-auto">
              <a
                href={member.email}
                className="bg-[#3d56f0] hover:bg-[#2b3ec7] text-white py-2 px-5 rounded-full text-sm font-medium shadow"
              >
                Email
              </a>
              <a
                href={member.profile}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-100 hover:bg-gray-200 text-[#1f1147] py-2 px-5 rounded-full text-sm font-medium shadow"
              >
                LinkedIn
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
