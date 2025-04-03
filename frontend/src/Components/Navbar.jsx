import React, { useState, useEffect } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest(".dropdown")) {
                setIsOpen(false);
            }
        };

        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <nav className="flex items-center justify-between p-4 shadow-md bg-white w-full">
            {/* Logo */}
            <div className="text-2xl font-bold text-purple-700 ml-26">INSIGHTE</div>

            {/* Navigation Links */}
            <div className="flex justify-center space-x-8 items-center text-gray-700">
                <a href="#home" className="text-sm hover:text-purple-700 transition duration-300">HOME</a>
                <a href="#about-us" className="text-sm hover:text-purple-700 transition duration-300">ABOUT US</a>

                {/* Services Dropdown */}
                <div className="relative dropdown">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-sm hover:text-purple-700 cursor-pointer transition duration-100 focus:outline-none"
                    >
                        SERVICES
                    </button>
                    <div className={`absolute left-0 mt-2 w-40 bg-white text-black rounded-lg shadow-lg transition-all duration-100 ease-in-out ${isOpen ? "block" : "hidden"}`}>
                        <a href="#homecare" className="block px-4 py-2 hover:bg-gray-200 text-sm">Homecare</a>
                        <a href="#online" className="block px-4 py-2 hover:bg-gray-200 text-sm">Online</a>
                        <a href="#shadow-teaching" className="block px-4 py-2 hover:bg-gray-200 text-sm">Shadow Teaching</a>
                        <a href="#counselling" className="block px-4 py-2 hover:bg-gray-200 text-sm">Counselling</a>
                    </div>
                </div>

                <a href="#contact-us" className="text-sm hover:text-purple-700 transition duration-300">CONTACT US</a>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-6 text-gray-700">
                <button className="relative overflow-hidden bg-purple-700 text-white px-6 py-2 
                    rounded-full font-semibold transition-transform duration-300 hover:scale-105 active:scale-95
                    before:absolute before:inset-0 before:bg-white/20 before:opacity-0 before:rounded-full before:transition-opacity 
                    before: duration-300 hover:before:opacity-100">
                    BOOK APPOINTMENT
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
