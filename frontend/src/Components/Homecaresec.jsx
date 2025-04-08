import React from "react";

const ChildcareHeroPage = () => {
  return (
    <div className="bg-gradient-to-b from-pink-100 via-purple-100 to-pink-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative text-center py-36 px-8 bg-gradient-to-r from-pink-300 to-purple-400 rounded-b-[6rem] overflow-hidden shadow-2xl">
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-8 leading-tight drop-shadow-2xl tracking-tight">
            Empowering Every <span className="text-yellow-200">Child</span>
          </h1>
          <p className="text-xl md:text-2xl text-white mb-12 drop-shadow-md font-medium">
            Therapy, support, and special education delivered right to your home.
          </p>
          <button className="bg-white text-pink-600 hover:bg-pink-200 hover:text-purple-700 font-semibold py-3 px-12 rounded-full shadow-xl transition duration-300 ease-in-out text-lg">
            Book a Session
          </button>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="max-w-7xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-8">
        {[
          {
            icon: "🚗",
            title: "No more commute",
            text: "With our at home services you can save both time and effort in travelling to centres.",
          },
          {
            icon: "🧩",
            title: "Integrated Care",
            text: "We integrate therapy, special education and parent training in our approach.",
          },
          {
            icon: "🛡️",
            title: "100% Safe and Vaccinated",
            text: "All our professionals are vaccinated and follow all safety protocols.",
          },
        ].map((card, i) => (
          <div
            key={i}
            className="bg-white bg-opacity-50 backdrop-blur-md p-6 rounded-3xl shadow-md hover:shadow-xl transition duration-300 border border-purple-100"
          >
            <div className="text-3xl mb-2">{card.icon}</div>
            <h3 className="text-lg font-bold text-purple-700 mb-2">
              {card.title}
            </h3>
            <p className="text-gray-700 text-sm">{card.text}</p>
          </div>
        ))}
      </div>

      {/* Homecare Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl font-bold text-purple-800 mb-4">Homecare</h2>
          <p className="text-lg text-gray-700">
            Insighte is your perfect home therapy and after-school remedial session partner as it offers each child their own learning path, interactive activities and smart goals.
          </p>
        </div>
        <div className="hidden md:block">
          <img
            src="/images/homecare-illustration.png"
            alt="Homecare Illustration"
            className="w-full h-auto rounded-2xl shadow-lg"
          />
        </div>
      </div>

      {/* Our Promise Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-purple-900 mb-10">
          Our Promise
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          {[
            {
              icon: "👦",
              title: "Child Centric Care",
              text: "We always aim to act in the best interest of the child. We follow the TEACCH approach for Autism and use an eclectic model to ensure the best of all worlds for your child's benefit.",
            },
            {
              icon: "📋",
              title: "Goals and Reports",
              text: "We give a learning path and smart goals for each child we work with. Parents can monitor their child's progress through monthly reports and daily updates on our app.",
            },
            {
              icon: "📄",
              title: "Qualified Professionals",
              text: "We recruit and train the best professionals from the space to work with you and your child. They are trained and supervised round the year by our clinical team.",
            },
            {
              icon: "👨‍👩‍👧",
              title: "Parent Collaboration",
              text: "We work along with the parents to ensure the best outcomes for the child. No care is substitute for the role played by parents in child's development.",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="text-4xl">{item.icon}</div>
              <div>
                <h3 className="text-xl font-semibold text-purple-800 mb-2">{item.title}</h3>
                <p className="text-gray-700 text-sm">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Section */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <h2 className="text-4xl font-bold text-center text-purple-900 mb-2">
          Transparent and Open Pricing
        </h2>
        <p className="text-center text-gray-600 mb-12">Always know what you'll pay.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Pricing Cards here (same as before) */}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-6xl mx-auto px-6 pt-10 pb-20">
        <h2 className="text-3xl font-bold text-purple-900 mb-10">
          Our most common <span className="block">asked questions.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-10 text-gray-700">
          {[
            {
              q: "Do you cover special needs support?",
              a: "Yes! Our special needs support includes support for learning disabilities, ADHD, autism and child counselling. All of these available within the comfort of your own home.",
            },
            {
              q: "How do I get Insighte services at home?",
              a: "You can book an appointment on our website and our care team will give you a call. Based on your child's needs we will assign an expert caregiver.",
            },
            {
              q: "What kind of goals does Insighte work with?",
              a: "We personalize the services for each child. We provide monthly smart goals and reports on a monthly basis with a session plan for the upcoming month.",
            },
            {
              q: "Are children of all ages eligible for your services?",
              a: "Our services primarily extend to school going children and begin around the age of 5. We also offer early intervention for younger children with parental support.",
            },
          ].map((faq, i) => (
            <div key={i}>
              <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-indigo-900 text-white rounded-3xl mx-6 mt-6 mb-20 p-10 flex items-center justify-between shadow-2xl relative overflow-hidden">
        <div>
          <h2 className="text-2xl font-bold text-cyan-300 mb-1">Get a free Consultation</h2>
          <p className="text-sm text-cyan-100">Not able to make a decision yet!</p>
        </div>
        <button className="text-cyan-300 font-semibold text-lg hover:underline">Book Now</button>
        <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500 rounded-br-full opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-yellow-400 rounded-tl-full opacity-20"></div>
      </div>
    </div>
  );
};

export default ChildcareHeroPage;
