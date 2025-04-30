import React from "react";
import {motion} from 'framer-motion';
import { Link, useNavigate } from "react-router-dom";
// --- Parents review testimonials ---
const testimonials = [
  {
    icon: "🤲",
    text: "Maheenaaz has a very sweet disposition and is quite punctual, patient and assertive. She has built a great rapport with Shlok and is able to keep him engaged for the duration of the class. He looks forward to his sessions with her. We have also noticed improvements in Shlok since Maheenaaz started her sessions with him – he is more verbal and communicates more with us. She takes the effort to discuss activities forecasted for the month, development plan and milestones achieved at the end of the month. We are glad to have engaged her for Shlok.",
    name: "Gayathri Mohanty",
    role: "Mother",
    image: "https://i.imgur.com/2yAfogF.png",
  },
  {
    icon: "🫶",
    text: "My son was diagnosed with a milder form of ADD (Attention Deficit Disorder). In the process of searching for and hiring a Special Educator to support and settle my son in the initial year of school in Middle Years. The service has led to many fruitful conversations and positive outcomes for my child. The position required constant interaction not only with the child and the parent but with teachers and classmates, as well as the ability to liaise between the parent and school staff.",
    name: "Yasmin",
    role: "Mother",
    image: "https://i.imgur.com/yNBL8HY.png",
  },
  {
    icon: "😊🥹🌈",
    text: "I’m very happy that I chose Insighte. I was at first very hesitant to hire a shadow teacher as I was worried if my daughter would become dependent on the teacher completely and not learn to be independent, but I love the way Chitra works with my child. She knows where to draw the line. She not only helps her in her online classes, but also guides her how to be independent. She clearly knows where to help and where to stay away and give my child a chance to explore it herself.",
    name: "Divya",
    role: "Mother",
    image: "https://i.imgur.com/WHo5V8x.png",
  },
];

// --- Pricing Plans Data ---
const pricingPlans = [
  {
    title: "Premium School Inclusion Therapist",
    price: "1200",
    unit: "day",
    bgColor: "bg-pink-300",
    // icon: "👩‍🏫",
    features: [
      "Experienced Shadow teachers with Behavioral Therapy, TEACCH and School Inclusion Trainings",
      "Ideal for children with high needs in Autism, ADHD, LD, Developmental delay etc",
      "Psychology/Special Ed/MSW professionals",
      "Daily reports, year round supervision",
      "Full day school – Mon to Friday",
      "Full day school – Mon to Friday, Billed for 30 days",
    ],
  },
  {
    title: "School Shadow Teacher",
    price: "850",
    unit: "day",
    bgColor: "bg-purple-300",
    // icon: "👧",
    features: [
      "Ideal for children with Autism, ADHD, LD",
      "Develops independence and classroom integration",
      "Psychology/Special Ed Professionals",
      "Supports behavioral, academic and social goals",
      "Daily reports, year round supervision and training",
      "3 hours, 5 days a week. Billed monthly for 30 days",
      "Additional hour @ Rs 3000 p.m",
    ],
  },
  {
    title: "School Shadow Teacher",
    price: "1000",
    unit: "day",
    bgColor: "bg-pink-400",
    // icon: "🧑‍🏫",
    popular: true,
    features: [
      "Ideal for children with Autism, ADHD, LD",
      "Psychology/Special Ed Professionals",
      "Develops independence and classroom integration",
      "Supports behavioral, academic and social goals",
      "Daily reports, year round supervision and training",
      "5 days a week. Billed monthly for 30 days",
    ],
  },
];

// --- Our Promise Section Data ---
const promises = [
  {
    title: "Steady Paced Learning",
    description:
      "Shadow teachers support students with behavioral concerns or learning difficulties and make necessary accommodations for them in the class. They provide one-on-one assistance by teaching the child at the right level.",
    icon: "🦒",
  },
  {
    title: "Communication",
    description:
      "Shadow teachers also encourage and work on the social and communication skills in order to develop a healthy peer relationship at school, which will further aid their interpersonal and intrapersonal communication.",
    icon: "📋",
  },
  {
    title: "Systemic Inclusion",
    description:
      "A purpose of a shadow teacher is not only to assist your child in the process of inclusion by working with him/her, but also to sensitize others about their needs and make them aware.",
    icon: "🖼️",
  },
  {
    title: "Qualified Professionals",
    description:
      "We recruit and train professionals from psychology, social work and disability studies background to ensure we give the best professionals to work with your child. They are supervised by our clinical team all year round.",
    icon: "🎨",
  },
];

// --- Components ---
function PricingCard({ title, price, unit, features, bgColor, popular, icon }) {
  const navigate = useNavigate();
  return (
    <div
      className={`w-full rounded-2xl shadow-xl p-6 ${bgColor} relative transform transition duration-300 hover:scale-105 hover:shadow-2xl flex flex-col justify-between`}
    >
      {popular && (
        <div className="absolute -top-3 -right-3 bg-white text-purple-700 font-semibold text-sm px-3 py-1 rounded-full shadow">
          ★ Most Popular
        </div>
      )}
      <div>
        <div className="text-4xl mb-2">{icon}</div>
        <h2 className="text-2xl font-bold text-purple-800 mb-1">{title}</h2>
        <div className="text-3xl font-bold text-purple-900 mb-4">
          ₹{price} <span className="text-lg font-normal">/{unit}</span>
        </div>
        <ul className="list-disc list-inside text-sm text-purple-800 space-y-1 mb-6">
          {features.map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
        </ul>
      </div>
      <button onClick={()=>navigate("/appform")} className="bg-purple-600 text-white font-semibold py-2 px-4 rounded hover:bg-purple-700">
        Enquire Now
      </button>
    </div>
  );
}

function InfoCard({ icon, title, description }) {
  return (
    <div className="flex items-start gap-4 bg-white shadow-md rounded-2xl p-6 text-left hover:shadow-lg transition-shadow duration-300">
      <div className="text-4xl">{icon}</div>
      <div>
        <h3 className="text-xl font-semibold text-purple-900 mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

// --- Main Component ---
export default function ShadowTeachingSec() {
  const navigate = useNavigate();
  return (
    <>
    <section className="bg-gradient-to-r from-[#f7ecfa] via-[#f0ddff] to-[#f7ecfa] py-56 px-6">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
    
    {/* Text Content */}
    <motion.div 
      className="md:w-1/2 text-center md:text-left"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h1 className="text-5xl md:text-6xl lg:text-6xl font-bold text-gray-900 leading-tight">
        Personalized <span className="bg-gradient-to-r from-[#cc66ff] to-[#9933ff] text-transparent bg-clip-text">Classroom Support</span> for Every Child
      </h1>
      <p className="text-lg text-gray-700 mt-6">
        Our trained shadow teachers provide compassionate one-on-one assistance in classroom settings — helping children with learning or behavioral needs succeed at their own pace.
      </p>
      <button onClick={()=>navigate("/appform")}className="mt-8 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full shadow-lg hover:opacity-90 transition">
        Book a Shadow Teacher
      </button>
    </motion.div>

    {/* Illustration */}
    <motion.div
      className="md:w-1/2"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <img
        src="\assests\shadowteaching.jpg"
        alt="Shadow teacher helping student in class"
        className="w-full max-w-md mx-auto"
      />
    </motion.div>
    
  </div>
</section>



      {/* Our Promise Section */}
      <section className="bg-gradient-to-br from-pink-100 via-purple-100 to-white py-20 px-6 text-center">
        <h2 className="text-4xl font-bold text-purple-900 mb-12">Our Promise</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {promises.map((promise, idx) => (
            <InfoCard key={idx} {...promise} />
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200 py-20 px-6 text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-2">
          Pricing built for businesses of all sizes.
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Always know what you’ll pay.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </section>

      {/* Parents Review Section */}
      <section className="bg-white py-20 px-6 text-center">
        <p className="uppercase tracking-wide text-sm text-gray-400 mb-2">
          Client Review
        </p>
        <h2 className="text-4xl font-bold text-gray-900 mb-12">
          Our parents vouch for us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto text-left">
          {testimonials.map((review, index) => (
            <div
              key={index}
              className="bg-purple-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="text-4xl mb-4">{review.icon}</div>
                <p className="text-gray-700 mb-6 leading-relaxed italic relative">
                  “{review.text}”
                </p>
              </div>
              <div className="flex items-center mt-auto pt-4 border-t border-gray-200">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-purple-300"
                />
                <div>
                  <p className="font-semibold text-gray-900">{review.name}</p>
                  <p className="text-sm text-purple-600">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-purple-100 py-16 px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-purple-900 mb-4">
          Get the Support Your Child Deserves
        </h2>
        <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
          Join hundreds of parents and schools who trust our shadow teachers to make inclusion a reality. Start your journey with us today.
        </p>
        <Link to="/contact-us"
       className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-all duration-300"
         > 
         Contact Us
         </Link>

        

      </section>
    </>
  );
}
