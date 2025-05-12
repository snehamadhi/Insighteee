import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";

const CounsellingApForm = () => {
  const { counsellorId } = useParams();
  const location = useLocation();

  // Get counsellor data from location state or fetch based on ID
  const counsellor = location.state?.counsellor || {};

  const [appointment, setAppointment] = useState({
    name: "",
    phone_num: "",
    email: "",
    counsellorName: counsellor?.name || "",
    address: "",
    date: "",
    time: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [availableTimes, setAvailableTimes] = useState([]);
  const [counsellorAvailability, setCounsellorAvailability] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Fetch counsellor data if not provided via location state
  useEffect(() => {
    const fetchCounsellorData = async () => {
      if (!counsellor?.name && counsellorId) {
        try {
          setIsLoading(true);
          // Replace with your actual API endpoint
          const response = await fetch(`https://insighte-etbt.onrender.com/counsellors/${counsellorId}`);
          if (response.ok) {
            const data = await response.json();
            setAppointment(prev => ({
              ...prev,
              counsellorName: data.name,
              counsellorId: data.id
            }));

            // Set counsellor availability
            setCounsellorAvailability(data.availability || defaultAvailability);
          } else {
            setErrorMessage("Could not load counsellor information.");
          }
        } catch (error) {
          console.error("Error fetching counsellor data:", error);
          setErrorMessage("Error loading counsellor information.");
        } finally {
          setIsLoading(false);
        }
      } else {
        // If counsellor data was provided via state, set it directly
        setCounsellorAvailability(counsellor?.availability || defaultAvailability);
        setIsLoading(false);
      }
    };

    fetchCounsellorData();
  }, [counsellorId, counsellor]);

  // Default availability pattern for demo purposes
  const defaultAvailability = {
    1: { // Monday
      start: "09:00",
      end: "17:00",
      breaks: ["12:30-13:30"]
    },
    2: { // Tuesday
      start: "10:00",
      end: "18:00",
      breaks: ["13:00-14:00"]
    },
    3: { // Wednesday
      start: "09:00",
      end: "17:00",
      breaks: ["12:30-13:30"]
    },
    4: { // Thursday
      start: "10:00",
      end: "18:00", 
      breaks: ["13:00-14:00"]
    },
    5: { // Friday
      start: "09:00",
      end: "16:00",
      breaks: ["12:00-13:00"]
    },
    6: { // Saturday
      start: "10:00",
      end: "14:00",
      breaks: []
    },
    0: { // Sunday
      available: false
    }
  };

  // Generate dates for the next 30 days
  const generateDates = () => {
    const dates = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      // Only include days where the counsellor is available
      const dayOfWeek = date.getDay();
      const dayAvailability = counsellorAvailability[dayOfWeek];

      if (dayAvailability && dayAvailability.available !== false) {
        dates.push({
          date: date,
          formatted: formatDate(date),
          dayName: getDayName(date),
          dayNumber: date.getDate()
        });
      }
    }

    return dates;
  };

  const formatDate = (date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  const getDayName = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  // Generate time slots based on counsellor availability
  const generateTimeSlots = (date) => {
    const selectedDay = new Date(date).getDay();
    const dayAvailability = counsellorAvailability[selectedDay];

    if (!dayAvailability || dayAvailability.available === false) {
      return [];
    }

    const times = [];

    // Parse start and end times
    const [startHour, startMinute] = dayAvailability.start.split(':').map(Number);
    const [endHour, endMinute] = dayAvailability.end.split(':').map(Number);

    // Convert break times to ranges that can be checked against
    const breakRanges = (dayAvailability.breaks || []).map(breakTime => {
      const [breakStart, breakEnd] = breakTime.split('-');
      const [breakStartHour, breakStartMinute] = breakStart.split(':').map(Number);
      const [breakEndHour, breakEndMinute] = breakEnd.split(':').map(Number);

      return {
        start: breakStartHour * 60 + breakStartMinute,
        end: breakEndHour * 60 + breakEndMinute
      };
    });

    // Generate 30-minute slots
    for (let hour = startHour; hour <= endHour; hour++) {
      for (let minute of [0, 30]) {
        // Skip times that are outside the availability range
        if (hour === endHour && minute >= endMinute) continue;
        if (hour === startHour && minute < startMinute) continue;

        const timeInMinutes = hour * 60 + minute;

        // Check if this time is during a break
        const isDuringBreak = breakRanges.some(range => 
          timeInMinutes >= range.start && timeInMinutes < range.end
        );

        if (!isDuringBreak) {
          times.push(`${hour}:${minute === 0 ? '00' : minute}`);
        }
      }
    }

    return times;
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setAppointment(prev => ({ ...prev, date: date }));
    setAvailableTimes(generateTimeSlots(date));
  };

  const handleTimeSelect = (time) => {
    setAppointment(prev => ({ ...prev, time: time }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAppointment((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!appointment.name || !appointment.phone_num || !appointment.email || !appointment.date || !appointment.time) {
      setErrorMessage("Please fill all required fields.");
      return;
    }

    setErrorMessage(""); // Clear any previous errors

    try {
      const res = await fetch("https://insighte-etbt.onrender.com/book-counselling-appointment/", {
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
        setErrorMessage("Failed to book appointment. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrorMessage("An error occurred. Please try again later.");
    }
  };

  // Get dates for the calendar
  const dates = isLoading ? [] : generateDates();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-pink-50 px-4 md:px-20 py-26 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-700 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading counsellor information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-pink-50 px-4 md:px-20 py-26">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight text-center mb-6">
          Book a session with
          <br />
          <span className="text-purple-600">{appointment.counsellorName}</span>
        </h1>

        {appointment.counsellorName && (
          <div className="text-center mb-10">
            <p className="text-lg text-gray-600">
              Expert in children's behavioral psychology and special education
            </p>
          </div>
        )}

        {isSubmitted ? (
          <div className="flex flex-col items-center justify-center py-20">
            <svg
              className="w-20 h-20 text-green-500 mb-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <h2 className="text-2xl font-semibold text-green-700 mb-2">Appointment Booked!</h2>
            <p className="text-gray-600 text-center">
              Your session with <span className="font-medium">{appointment.counsellorName}</span> has been scheduled.
              <br />
              We’ll contact you shortly for confirmation.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap">
              {/* Left Side - Calendar */}
              <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-6">
                  Select Date & Time
                </h2>

                {dates.length > 0 ? (
                  <>
                    {/* Date selection */}
                    <div className="mb-6">
                      <h3 className="text-sm font-medium text-gray-500 mb-3">SELECT DATE</h3>
                      <div className="grid grid-cols-7 gap-2">
                        {dates.slice(0, 7).map((dateObj, index) => (
                          <div
                            key={index}
                            className={`cursor-pointer rounded-lg p-2 flex flex-col items-center justify-center transition-all duration-300 ${
                              selectedDate === dateObj.formatted
                                ? "bg-purple-600 text-white"
                                : "hover:bg-purple-100"
                            }`}
                            onClick={() => handleDateSelect(dateObj.formatted)}
                          >
                            <span className="text-xs text-gray-500">{dateObj.dayName}</span>
                            <span className="text-lg font-semibold text-gray-700">{dateObj.dayNumber}</span>
                          </div>
                        ))}
                      </div>

                      {dates.length > 7 && (
                        <div className="grid grid-cols-7 gap-2 mt-4">
                          {dates.slice(7, 14).map((dateObj, index) => (
                            <div
                              key={index}
                              className={`cursor-pointer rounded-lg p-2 flex flex-col items-center justify-center transition-all duration-300 ${
                                selectedDate === dateObj.formatted
                                  ? "bg-purple-600 text-white"
                                  : "hover:bg-purple-100"
                              }`}
                              onClick={() => handleDateSelect(dateObj.formatted)}
                            >
                              <span className="text-xs text-gray-500">{dateObj.dayName}</span>
                              <span className="text-lg font-semibold text-gray-700">{dateObj.dayNumber}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Time selection */}
                    {selectedDate && (
                      <div className="mb-6">
                        <h3 className="text-sm font-medium text-gray-500 mb-3">SELECT TIME</h3>
                        <div className="grid grid-cols-3 gap-2">
                          {availableTimes.map((time, index) => (
                            <div
                              key={index}
                              className={`cursor-pointer rounded-lg p-3 flex items-center justify-center transition-all duration-300 ${
                                appointment.time === time
                                  ? "bg-purple-600 text-white"
                                  : "hover:bg-purple-100"
                              }`}
                              onClick={() => handleTimeSelect(time)}
                            >
                              <span className="text-sm text-gray-700 font-medium">{time}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* No available dates message */}
                    {!dates.length && (
                      <p className="text-center text-sm text-gray-500">No available dates this month</p>
                    )}
                  </>
                ) : null}
              </div>

              {/* Right Side - Personal Information Form */}
              <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-xl p-6 mt-6 lg:mt-0">
                <h2 className="text-xl font-semibold text-gray-800 mb-6">
                  Personal Information
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-600 mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={appointment.name}
                      onChange={handleChange}
                      className="border border-gray-300 rounded-md px-3 py-2 w-full"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="phone_num" className="block text-sm font-medium text-gray-600 mb-2">Phone Number</label>
                    <input
                      type="text"
                      id="phone_num"
                      name="phone_num"
                      value={appointment.phone_num}
                      onChange={handleChange}
                      className="border border-gray-300 rounded-md px-3 py-2 w-full"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-600 mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={appointment.email}
                      onChange={handleChange}
                      className="border border-gray-300 rounded-md px-3 py-2 w-full"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-600 mb-2">Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={appointment.address}
                      onChange={handleChange}
                      className="border border-gray-300 rounded-md px-3 py-2 w-full"
                    />
                  </div>

                  <div className="mb-6">
                    <button
                      type="submit"
                      className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 w-full"
                    >
                      Book Appointment
                    </button>
                  </div>

                  {errorMessage && (
                    <div className="text-red-500 text-sm text-center mb-4">
                      {errorMessage}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CounsellingApForm;
