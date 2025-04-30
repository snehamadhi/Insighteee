import React, { useState, useEffect } from "react";
import {Link} from 'react-router-dom';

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
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-[100] px-10 py-0 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
                <a href="/"><img src="\assests\insighte_logo.png" alt="Insighte Logo" className="h-20 " /></a>
                <span className="text-2xl font-bold text-purple-700"></span>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center space-x-10 text-gray-700">
                <Link to='/'  className="text-sm hover:text-purple-700 transition duration-300">HOME</Link>
                <Link to='/about'  className="text-sm hover:text-purple-700 transition duration-300">ABOUT</Link>
                <Link to='/blogs'className="text-sm hover:text-purple-700 transition duration-300">BLOGS</Link>

                {/* Services Dropdown */}
                <div className="relative dropdown">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-sm hover:text-purple-700 cursor-pointer transition duration-100 focus:outline-none"
                    >
                        SERVICES
                    </button>

                    {/* Dropdown Menu */}
                    <div className={`absolute top-full left-0 mt-2 w-48 bg-white text-black rounded-lg shadow-lg z-50 transition-all duration-200 ease-in-out ${isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>
                        <Link to='/homecare' onClick={()=>{setIsOpen(false)}} className="block px-4 py-2 hover:bg-gray-200 text-sm">Homecare</Link>
                        <Link to='/shadow-teaching'onClick={()=>{setIsOpen(false)}} className="block px-4 py-2 hover:bg-gray-200 text-sm">Shadow Teaching</Link>
                        <Link to='/counselling' onClick={()=>{setIsOpen(false)}}  className="block px-4 py-2 hover:bg-gray-200 text-sm">Counselling</Link>
                    </div>
                </div>

                <Link to='contact-us' className="text-sm hover:text-purple-700 transition duration-300">CONTACT US</Link>
            </div>

            {/* Book Appointment Button */}
            <Link to='/appform'>
            <button className="relative overflow-hidden bg-purple-700 text-white px-6 py-2 rounded-full font-semibold transition-transform duration-300 hover:scale-105 active:scale-95 before:absolute before:inset-0 before:bg-white/20 before:opacity-0 before:rounded-full before:transition-opacity before:duration-300 hover:before:opacity-100">
                BOOK APPOINTMENT
            </button>
            </Link>
        </nav>
    );
};

export default Navbar;
