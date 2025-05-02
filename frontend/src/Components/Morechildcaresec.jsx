import React, { useState } from "react";

const MoreChildcareExpertsSection = () => {
  const [showAll, setShowAll] = useState(false);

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
    {
      name: "Aabharna Sudekar",
      role: "Asst Child Psychologist",
      image: "/assests/aabharna.png",
      description:
        "Aabharna has worked as an Assistant Professor in Psychology for the past 15 years. Being a parent of two adolescent boys, and having worked in colleges, she firmly believes that every child is unique and has to be nurtured for who he or she is.",
    },
    {
      name: "Sirisha S R",
      role: "Asst Child Psychologist",
      image: "/assests/sirisha.png",
      description:
        "Sirisha holds an MSc. degree in Counseling Psychology. She has organized workshops, providing mental health support and material to enhance the wellbeing of teachers and students–adolescents, young and older adults schools.",
    },
    {
      name: "Thrisha Senthil",
      role: "Asst Child Psychologist",
      image: "/assests/thrisha.png",
      description:
        "Thrisha holds a Master’s degree in Psychology. She strongly believes in creating a safe space for her children and is the biggest cheerleader of her children, celebrating and encouraging everything they do.",
    },
    {
      name: "Sisca V Shaji",
      role: "Asst Child Psychologist",
      image: "/assests/sisca.png",
      description:
        "Sisca is an ardent Psychologist, who has completed her Post Graduation in Clinical Psychology. She is dedicated to fostering a safe environment and working with each child to develop customized plans to improve their quality of life.",
    },
    {
      name: "Karthika Suseelan",
      role: "Asst Child Psychologist",
      image: "/assests/karthika.png",
      description:
        "Karthika holds a Master’s degree in Clinical Psychology. She has worked with children with special needs during her academic years. She strongly believes that each child is unique and talented in their own way, and the world needs all kinds of brains.",
    },
    {
      name: "Reeba Shaji",
      role: "Asst Child Psychologist",
      image: "/assests/reeba.png",
      description:
        "Reeba is a Master’s Graduate in Psychology. She has an eclectic approach that includes cognitive behavioral techniques with an eye toward how individuals can use their support system, resources, and newly learned skills to live the kind of life they envision for themselves.",
    },
    {
      name: "Krishna Kanabar",
      role: "Asst Child Psychologist",
      image: "/assests/krishna.png",
      description:
        "Krishna Kanabar is an Assistant Behavior Therapist with a Master’s degree in Applied Psychology. Childhood to her is an important part of life and that it should be filled with opportunities to be a child and enjoy the moment wholly.",
    },
    {
      name: "Jithiya Prakash",
      role: "Asst Child Psychologist",
      image: "/assests/jithiya.png",
      description:
        "Rintu pursued MSc in Applied Psychology. She has experience working with and training children with learning disabilities and is committed to reinforcing positive feelings and behaviors in children, thus helping children to lead healthier and happier lives.",
    },
    
  ];

  const visibleExperts = showAll ? experts : experts.slice(0, 8);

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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {visibleExperts.map((expert, index) => (
          <div
            key={index}
            className="group bg-white rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-1 transition duration-300 border border-purple-100 p-6 flex flex-col items-center text-center"
          >
            <div className="w-35 h-35 md:w-32 md:h-32 rounded-xl overflow-hidden border-4 border-pink-200 shadow-md mb-4">
              <img
                src={expert.image}
                alt={expert.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-purple-900 group-hover:text-pink-600 transition duration-300">
              {expert.name}
            </h3>
            <p className="text-xs text-pink-500 uppercase tracking-wider font-semibold mb-3">
              {expert.role}
            </p>
            <p className="text-sm text-purple-800 leading-relaxed">
              {expert.description}
            </p>
          </div>
        ))}
      </div>

      {!showAll && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setShowAll(true)}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-full shadow-md hover:shadow-xl hover:scale-105 transition transform duration-300"
          >
            Load More Experts
          </button>
        </div>
      )}
    </section>
  );
};

export default MoreChildcareExpertsSection;
