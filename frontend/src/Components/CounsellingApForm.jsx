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
    counsellorId: counsellorId || "",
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
          const response = await fetch(`http://localhost:8000/counsellors/${counsellorId}`);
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
    if (!appointment.name || !appointment.phone_num || !appointment.email || 
        !appointment.counsellorId || !appointment.date || !appointment.time) {
      setErrorMessage("Please fill all required fields.");
      return;
    }

    setErrorMessage(""); // Clear any previous errors

    try {
      const res = await fetch("http://localhost:8000/book-counselling-appointment/", {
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

        <div className="flex flex-col lg:flex-row gap-8">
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
                        className={`cursor-pointer rounded-lg p-2 flex flex-col items-center justify-center ${
                          selectedDate === dateObj.formatted 
                            ? 'bg-purple-600 text-white' 
                            : 'hover:bg-purple-100'
                        }`}
                        onClick={() => handleDateSelect(dateObj.formatted)}
                      >
                        <span className="text-xs">{dateObj.dayName}</span>
                        <span className="text-lg font-medium">{dateObj.dayNumber}</span>
                      </div>
                    ))}
                  </div>
                  
                  {dates.length > 7 && (
                    <div className="grid grid-cols-7 gap-2 mt-2">
                      {dates.slice(7, 14).map((dateObj, index) => (
                        <div 
                          key={index + 7} 
                          className={`cursor-pointer rounded-lg p-2 flex flex-col items-center justify-center ${
                            selectedDate === dateObj.formatted 
                              ? 'bg-purple-600 text-white' 
                              : 'hover:bg-purple-100'
                          }`}
                          onClick={() => handleDateSelect(dateObj.formatted)}
                        >
                          <span className="text-xs">{dateObj.dayName}</span>
                          <span className="text-lg font-medium">{dateObj.dayNumber}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Time selection */}
                {selectedDate && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-3">SELECT TIME</h3>
                    {availableTimes.length > 0 ? (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {availableTimes.map((time, index) => (
                          <div
                            key={index}
                            className={`cursor-pointer rounded-lg p-2 text-center ${
                              appointment.time === time 
                                ? 'bg-purple-600 text-white' 
                                : 'bg-gray-100 hover:bg-purple-100'
                            }`}
                            onClick={() => handleTimeSelect(time)}
                          >
                            {time}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 italic">No available times for this date.</p>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No available dates for this counsellor in the next 30 days.</p>
                <p className="text-sm text-gray-400 mt-2">Please contact us directly to schedule an appointment.</p>
              </div>
            )}

            {/* Counsellor Information */}
            <div className="mt-8">
              <h3 className="text-sm font-medium text-gray-500 mb-3">COUNSELLOR INFO</h3>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold text-lg">
                      {appointment.counsellorName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">{appointment.counsellorName}</h4>
                    <p className="text-sm text-gray-500">Child Psychology Specialist</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Sessions typically last 45-60 minutes. Please arrive 10 minutes early for your first appointment.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-500 mb-3">CONTACT INFO</h3>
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
          </div>

          {/* Right Side - Form */}
          <div className="w-full lg:w-1/2">
            {!isSubmitted ? (
              <form
                className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-5"
                onSubmit={handleSubmit}
              >
                <div className="space-y-1">
                  <label className="text-sm text-gray-600">Your Name*</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    name="name"
                    value={appointment.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm text-gray-600">Phone Number*</label>
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    name="phone_num"
                    value={appointment.phone_num}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm text-gray-600">Email Address*</label>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    name="email"
                    value={appointment.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm text-gray-600">Counsellor</label>
                  <div className="bg-gray-100 px-4 py-3 rounded-xl text-sm text-gray-700 font-medium">
                    {appointment.counsellorName || "No counsellor selected"}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm text-gray-600">Service Address*</label>
                  <textarea
                    placeholder="Complete service address with pincode"
                    name="address"
                    value={appointment.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-pink-50 text-sm outline-none focus:ring-2 focus:ring-pink-300 min-h-[80px]"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm text-gray-600">Session Details</label>
                  <div className="bg-gray-100 px-4 py-3 rounded-xl text-sm flex justify-between">
                    <span>
                      {appointment.date ? new Date(appointment.date).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'long', 
                        day: 'numeric' 
                      }) : 'No date selected'}
                    </span>
                    <span>{appointment.time || 'No time selected'}</span>
                  </div>
                </div>

                {errorMessage && (
                  <p className="text-red-500 text-sm">{errorMessage}</p>
                )}

                <button
                  type="submit"
                  disabled={!appointment.date || !appointment.time}
                  className={`w-full py-3 rounded-full text-lg font-medium ${
                    !appointment.date || !appointment.time
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-purple-600 text-white hover:bg-purple-700 transition'
                  }`}
                >
                  Book Session
                </button>
              </form>
            ) : (
              <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center min-h-[400px]">
                <div className="text-6xl text-green-600">✔</div>
                <h2 className="text-xl text-gray-800 mt-4 text-center">Thank you! Your appointment is confirmed.</h2>
                <p className="text-gray-600 mt-2 text-center">We will send you a confirmation email shortly.</p>
                <div className="mt-6 bg-gray-100 p-4 rounded-xl w-full">
                  <p className="font-medium text-gray-800">Appointment Details:</p>
                  <p className="text-gray-600">
                    {appointment.date ? new Date(appointment.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric',
                      month: 'long', 
                      day: 'numeric' 
                    }) : ''} at {appointment.time}
                  </p>
                  <p className="text-gray-600">Counsellor: {appointment.counsellorName}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounsellingApForm;