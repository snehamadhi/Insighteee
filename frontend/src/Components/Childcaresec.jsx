import React from "react";

const ChildcareExpertsSection = ({onViewAll}) => {
  const experts = [
    {
      name: "Praneesha Preman T",
      role: "Child Psychologist",
      image: "/assests/praneesha.jpg",
      description:
        "Praneesha holds a Masters in Psychology and her approach is focused on enhancing children's interpersonal skills and social relationships.",
    },
    {
      name: "Kavitha M",
      role: "Child Psychologist",
      image: "/assests/kavitha.jpg",
      description:
        "Kavitha has a Masters in Psychology and her pioneering teaching methods are loved by the children she works with as they are combined with creativity and play to foster social skills.",
    },
    {
      name: "Rushali Chengappa",
      role: "Child Psychologist",
      image: "/assests/rushali.jpg",
      description:
        "Rushali holds a Masters in Psychology. Her work approach is based on using a multisensory approach for children with ADHD, Autism, Learning Disability at schools.",
    },
    {
      name: "Anusha Alva",
      role: "Child Psychologist",
      image: "/assests/anushaalva.jpg",
      description:
        "Anusha holds a Masters in Psychology and follows a child friendly and holistic approach in her sessions. She works with clients in building life skills that could help them thrive in life.",
    },
    {
      name: "Chitra Shekar",
      role: "Child Psychologist",
      image: "/assests/chitrashekar.jpg",
      description:
        "Chitra has a masters in Psychology and advocates for the Mental Health and wellbeing of the child by giving voice to the child.",
    },
    {
      name: "Radhika Mapara",
      role: "Child Psychologist",
      image: "/assests/radhikamapara.jpg",
      description:
        "Radhika holds a Masters in Psychology and believes in working and integrating the work of all the stakeholders to implement Inclusion.",
    },
    {
      name: "Nikita Nath",
      role: "Child Psychologist",
      image: "/assests/nikithanath.jpg",
      description:
        "Nikita has a masters in Psychology. She believes in working with stakeholders while making behavior modifications for a child.",
    },
    {
      name: "Mahenaaz",
      role: "Child Psychologist",
      image: "/assests/mahenaaz.jpg",
      description:
        "Mahenaaz holds a Masters in Psychology and follows a child friendly and holistic approach in her sessions.",
    },
  ];

  return (
    <section className="py-28 px-6 md:px-16 bg-gradient-to-br from-pink-50 via-purple-100 to-white">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-700 mb-4">
          Meet Our Childcare Experts
        </h2>
        <p className="text-lg text-purple-700 max-w-2xl mx-auto">
          Passionate minds nurturing future generations with inclusive care and support.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12">
        {experts.slice(0, 4).map((expert, index) => (
          <div
            key={index}
            className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition duration-300 border border-purple-100 p-8 flex flex-col items-center text-center hover:-translate-y-1"
          >
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-pink-200 shadow-md mb-5">
              <img
                src={expert.image}
                alt={expert.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg font-semibold text-purple-900 group-hover:text-pink-600 transition duration-300">
              {expert.name}
            </h3>
            <p className="text-xs text-pink-500 uppercase tracking-widest font-semibold mb-3">
              {expert.role}
            </p>
            <p className="text-sm text-purple-800 leading-relaxed">
              {expert.description}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center mt-16">
        <button
        onClick={onViewAll}
          className="inline-block px-10 py-3 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white rounded-full text-sm font-semibold shadow-lg transition duration-300"
        >
          View All Experts
        </button>
      </div>
    </section>
  );
};

export default ChildcareExpertsSection;
