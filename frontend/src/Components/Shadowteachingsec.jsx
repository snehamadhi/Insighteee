import React from "react";

// InfoCard Component
function InfoCard({ icon, title, description }) {
  return (
    <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-xl w-full sm:w-[300px] flex flex-col justify-between h-64 transition-transform duration-300 hover:scale-105">
      <div className="flex items-center mb-4">
        <img src={icon} alt="icon" className="w-8 h-8 mr-3" />
        <h3 className="text-xl font-semibold text-purple-800">{title}</h3>
      </div>
      <p className="text-gray-700 text-sm">{description}</p>
    </div>
  );
}

// SupportFeaturesSection Component
export function SupportFeaturesSection() {
  const cards = [
    {
      icon: "https://img.icons8.com/color/48/classroom.png",
      title: "Integrating into classrooms",
      description:
        "Our Educational Assistants help children with special needs to integrate into mainstream classrooms.",
    },
    {
      icon: "https://img.icons8.com/color/48/handshake.png",
      title: "The Missing Link",
      description:
        "They build an empathic relationship with the child and their support system (i.e. the school and family).",
    },
    {
      icon: "https://img.icons8.com/color/48/heart-health.png",
      title: "Empathy driven",
      description:
        "They establish a relationship of trust and security with the child to assist them and help monitor progress.",
    },
  ];

  return (
    <section className="bg-gradient-to-bl from-pink-100 via-purple-50 to-blue-100 py-20 px-8">
      <div className="max-w-7xl mx-auto">

        {/* Info Cards */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch gap-8 mb-20">
          {cards.map((card, index) => (
            <InfoCard key={index} {...card} />
          ))}
        </div>

        {/* Shadow Teacher Support Illustration + Text */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-purple-900 leading-snug mb-6">
              Shadow Teacher <br /> Support in Schools
            </h2>
            <p className="text-gray-700 mb-4 text-lg">
              The classroom environment with one teacher responsible for numerous children limits the amount of personalized support they can provide.
            </p>
            <p className="text-gray-700 text-lg">
              Shadow teachers bridge this gap in learning through their specialized one-on-one support. They work as a collaborator with the child, the teacher(s), the staff, and the parents/guardians.
            </p>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <img
              src="/images/shadow-teacher-support.png"
              alt="Shadow Teacher Illustration"
              className="w-80 h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ShadowTeacherSection Component
export function ShadowTeacherSection() {
  return (
    <section className="bg-gradient-to-br from-pink-200 via-pink-100 to-purple-200 py-16 px-8 text-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Side Illustration */}
        <div className="relative flex justify-center items-center">
          <div className="relative w-80 h-[420px] bg-gradient-to-tr from-blue-100 to-purple-100 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-6">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-yellow-300 shadow-md">
              <img
                src="/images/shadow-teacher.png"
                alt="Teacher"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* Right Side Text */}
        <div>
          <h2 className="text-4xl font-bold mb-4 text-purple-800">Shadow Teacher</h2>
          <button className="bg-white text-purple-600 font-semibold px-6 py-2 rounded-full shadow mb-6">
            Book Now
          </button>
          <p className="text-lg leading-relaxed text-gray-700 max-w-md">
            Get professionally trained psychologists to provide one-on-one
            support for your child in the classroom environment.
          </p>
        </div>
      </div>
    </section>
  );
}
// SupportInfoSection Component
export function SupportInfoSection() {
      return (
        <section className="bg-white py-16 px-8 text-gray-800 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-purple-700">
              Why Choose a Shadow Teacher?
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
              Shadow teachers provide personalized assistance to students who require additional academic or behavioral support.
              They help improve classroom engagement, confidence, and overall learning outcomes by adapting the curriculum to the student's unique needs.
            </p>
          </div>
        </section>
      );
    }
    