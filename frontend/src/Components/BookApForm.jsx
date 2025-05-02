import React, { useState } from "react";

const BookApForm = () => {
  const [appointment, setAppointment] = useState({
    name: "",
    phone_num: "",
    email: "",
    service: "",
    address: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const validServices = ["Counselling", "Homecare", "Shadow Teacher"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAppointment((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate service
    if (!validServices.includes(appointment.service)) {
      setErrorMessage("Please select a valid service (Counselling, Homecare, Shadow Teacher).");
      return;
    }

    setErrorMessage(""); // Clear any previous errors

    try {
      const res = await fetch("https://insighte-etbt.onrender.com/book-appointment/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(appointment),
      });

      if (res.ok) {
        setIsSubmitted(true); // Set submission state to true on success
      } else {
        console.error("Failed to submit form.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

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
      {!isSubmitted ? (
        <form
          className="w-full md:w-1/2 bg-white rounded-2xl shadow-xl p-8 space-y-5"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Your name"
            name="name"
            value={appointment.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
          />
          <input
            type="tel"
            placeholder="Phone number"
            name="phone_num"
            value={appointment.phone_num}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
          />
          <input
            type="email"
            placeholder="Email address"
            name="email"
            value={appointment.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
          />
          <input
            name="service"
            placeholder="Service"
            value={appointment.service}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
          />
          <input
            type="text"
            placeholder="Complete service address with pincode"
            name="address"
            value={appointment.address}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
          />
          {errorMessage && (
            <p className="text-red-500 text-sm">{errorMessage}</p>
          )}
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-full hover:bg-purple-700 transition text-lg font-medium"
          >
            Book Now
          </button>
        </form>
      ) : (
        <div className="w-full md:w-1/2 bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center">
          <div className="text-6xl text-green-600">✔</div>
          <h2 className="text-xl text-gray-800 mt-4">Thank you! We will get back to you soon.</h2>
        </div>
      )}
    </div>
  );
};

export default BookApForm;
