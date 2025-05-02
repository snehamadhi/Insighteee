import React, { useState } from "react";

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://insighte-etbt.onrender.com/contact-us/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsSubmitted(true); // Change to tick mark on successful submission
      } else {
        console.error("Failed to submit form.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <section className="bg-gradient-to-br from-gray-100 to-gray-200 py-30 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left: Contact Info & Map */}
        <div className="space-y-6">
          <h2 className="text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Contact Us
          </h2>
          <p className="text-xl text-gray-700 mb-6">
            Reach out to us – We're happy to assist!
          </p>

          <div className="space-y-5 text-base">
            <div className="flex items-center gap-3 text-blue-700">
              <span className="text-2xl">📧</span>
              <a href="mailto:care@insighte.in" className="hover:underline">
                care@insighte.in
              </a>
            </div>
            <div className="flex items-center gap-3 text-blue-700">
              <span className="text-2xl">📞</span>
              <a href="tel:8050072920" className="hover:underline">
                8050072920
              </a>
            </div>
          </div>

          <div className="mt-8 rounded-xl overflow-hidden shadow-2xl border border-gray-300">
            <iframe
              title="Insighte Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.152697234689!2d77.70186141438472!3d12.95715859086952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13a72e1eecaf%3A0x81db23612941f127!2sInsighte%20Childcare!5e0!3m2!1sen!2sin!4v1614084259626!5m2!1sen!2sin"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Right: Form or Success */}
        <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-200">
          {!isSubmitted ? (
            <>
              <h3 className="text-3xl font-semibold text-gray-800 mb-8">
                Email us, and we'll get back to you!
              </h3>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="relative">
                  <label className="text-sm text-gray-600 font-medium absolute left-4 -top-3 bg-white px-1">
                    Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className="w-full border border-yellow-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300 rounded-xl px-5 py-3 mt-2 outline-none text-gray-700"
                  />
                </div>
                <div className="relative">
                  <label className="text-sm text-gray-600 font-medium absolute left-4 -top-3 bg-white px-1">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full border border-yellow-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300 rounded-xl px-5 py-3 mt-2 outline-none text-gray-700"
                  />
                </div>
                <div className="relative">
                  <label className="text-sm text-gray-600 font-medium absolute left-4 -top-3 bg-white px-1">
                    Phone
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="xxx-xxx-xxxx"
                    className="w-full border border-yellow-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300 rounded-xl px-5 py-3 mt-2 outline-none text-gray-700"
                  />
                </div>
                <div className="relative">
                  <label className="text-sm text-gray-600 font-medium absolute left-4 -top-3 bg-white px-1">
                    What can we help you with?
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Example Text"
                    className="w-full border border-yellow-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-300 rounded-xl px-5 py-3 mt-2 outline-none resize-none text-gray-700"
                    rows="4"
                  />
                </div>

                <p className="text-sm text-gray-500 text-center">
                  Please read our{" "}
                  <a href="#" className="text-blue-600 underline">
                    Privacy Policy
                  </a>{" "}
                  before submitting.
                </p>

                <button
                  type="submit"
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-full transition-all duration-300 shadow-md"
                >
                  Submit
                </button>
              </form>
            </>
          ) : (
            // Show the tick mark and success message
            <div className="flex flex-col justify-center items-center text-center text-gray-800">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-24 h-24 text-green-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <h2 className="text-3xl font-bold text-green-500 mt-4">
                Form Submitted Successfully!
              </h2>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
