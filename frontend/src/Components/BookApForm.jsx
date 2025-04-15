import React from "react";

const BookApForm = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-pink-50 px-6 md:px-20 py-16 flex flex-col md:flex-row justify-between items-center gap-10">
      {/* Left Side */}
      <div className="w-full md:w-1/2 space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
          Book a free consultation
          <br />
          <span className="text-purple-600">With our childcare experts</span>
        </h1>
        <p className="text-gray-600 text-lg">
          We're excited to support your child.
        </p>
        <div className="text-sm text-gray-800 space-y-2">
          <p>
            <strong>General Enquiries:</strong>{" "}
            <a href="tel:+918050072920" className="text-blue-600 underline">
              +91 8050072920
            </a>
          </p>
          <p className="flex items-center gap-2">
            <strong>Counselling Support:</strong>
            <a
              href="https://wa.me/918050072920"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                alt="WhatsApp"
                className="w-5 h-5"
              />
              <span className="text-green-600 font-semibold">WhatsApp</span>
            </a>
          </p>
        </div>
      </div>

      {/* Right Side */}
      <form className="w-full md:w-1/2 bg-white rounded-2xl shadow-xl p-8 space-y-5">
        <input
          type="text"
          placeholder="Your name"
          className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
        />
        <input
          type="tel"
          placeholder="Phone number"
          className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
        />
        <input
          type="email"
          placeholder="Email address"
          className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
        />
        <select className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm text-gray-500 outline-none focus:ring-2 focus:ring-pink-300">
          <option>Select a Service</option>
          <option>Speech Therapy</option>
          <option>Child Counselling</option>
          <option>Parent Coaching</option>
        </select>
        <input
          type="text"
          placeholder="Complete service address with pincode"
          className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
        />
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-3 rounded-full hover:bg-purple-700 transition text-lg font-medium"
        >
          Book Now
        </button>
      </form>
    </div>
  );
};

export default BookApForm;
