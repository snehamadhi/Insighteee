import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest(".dropdown") && !event.target.closest(".mobile-menu-button")) {
                setIsOpen(false);
            }
        };

        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    // Close mobile menu when window is resized to desktop size
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 px-4 lg:px-10 py-0 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
                <a href="/" className="flex items-center">
                    <img src="/assests/insighte_logo.png" alt="Insighte Logo" className="h-16 lg:h-20" />
                </a>
                <span className="text-2xl font-bold text-purple-700"></span>
            </div>

            {/* Hamburger Button (Mobile only) */}
            <button 
                className="lg:hidden mobile-menu-button focus:outline-none"
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
            >
                <div className="w-6 h-5 flex flex-col justify-between">
                    <span className={`h-0.5 w-full bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'transform rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`h-0.5 w-full bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                    <span className={`h-0.5 w-full bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'transform -rotate-45 -translate-y-2' : ''}`}></span>
                </div>
            </button>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-10 text-gray-700">
                <Link to='/' className="text-sm hover:text-purple-700 transition duration-300">HOME</Link>
                <Link to='/about' className="text-sm hover:text-purple-700 transition duration-300">ABOUT</Link>
                <a href="https://insighte.eastus.cloudapp.azure.com/" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-purple-700 transition duration-300">SUZU AI</a>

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
                        <Link to='/homecare' onClick={() => { setIsOpen(false) }} className="block px-4 py-2 hover:bg-gray-200 text-sm">Homecare</Link>
                        <Link to='/shadow-teaching' onClick={() => { setIsOpen(false) }} className="block px-4 py-2 hover:bg-gray-200 text-sm">Shadow Teaching</Link>
                        <Link to='/counselling' onClick={() => { setIsOpen(false) }} className="block px-4 py-2 hover:bg-gray-200 text-sm">Counselling</Link>
                    </div>
                </div>

                <Link to='/contact-us' className="text-sm hover:text-purple-700 transition duration-300">CONTACT US</Link>
            </div>

            {/* Book Appointment Button (Desktop) */}
            <Link to='/appform' className="hidden lg:block">
                <button className="relative overflow-hidden bg-purple-700 text-white px-6 py-2 rounded-full font-semibold transition-transform duration-300 hover:scale-105 active:scale-95 before:absolute before:inset-0 before:bg-white/20 before:opacity-0 before:rounded-full before:transition-opacity before:duration-300 hover:before:opacity-100">
                    BOOK APPOINTMENT
                </button>
            </Link>

            {/* Mobile Menu */}
            <div className={`lg:hidden fixed inset-0 bg-white z-90 pt-24 pb-6 px-6 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col space-y-6">
                    <Link to='/' onClick={toggleMobileMenu} className="text-lg text-gray-700 font-medium hover:text-purple-700 transition duration-300">HOME</Link>
                    <Link to='/about' onClick={toggleMobileMenu} className="text-lg text-gray-700 font-medium hover:text-purple-700 transition duration-300">ABOUT</Link>
                    <Link to='/blogs' onClick={toggleMobileMenu} className="text-lg text-gray-700 font-medium hover:text-purple-700 transition duration-300">BLOGS</Link>
                    
                    {/* Mobile Services Dropdown */}
                    <div className="flex flex-col space-y-2">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-lg text-gray-700 font-medium hover:text-purple-700 text-left transition duration-300 flex items-center justify-between"
                        >
                            SERVICES
                            <svg className={`w-4 h-4 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>
                        
                        <div className={`pl-4 flex flex-col space-y-3 transition-all duration-200 ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                            <Link to='/homecare' onClick={toggleMobileMenu} className="text-gray-600 hover:text-purple-700">Homecare</Link>
                            <Link to='/shadow-teaching' onClick={toggleMobileMenu} className="text-gray-600 hover:text-purple-700">Shadow Teaching</Link>
                            <Link to='/counselling' onClick={toggleMobileMenu} className="text-gray-600 hover:text-purple-700">Counselling</Link>
                        </div>
                    </div>
                    
                    <Link to='/contact-us' onClick={toggleMobileMenu} className="text-lg text-gray-700 font-medium hover:text-purple-700 transition duration-300">CONTACT US</Link>
                    
                    {/* Book Appointment Button (Mobile) */}
                    <Link to='/appform' onClick={toggleMobileMenu} className="mt-4">
                        <button className="w-full relative overflow-hidden bg-purple-700 text-white px-6 py-3 rounded-full font-semibold transition-transform duration-300 hover:scale-105 active:scale-95 before:absolute before:inset-0 before:bg-white/20 before:opacity-0 before:rounded-full before:transition-opacity before:duration-300 hover:before:opacity-100">
                            BOOK APPOINTMENT
                        </button>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
