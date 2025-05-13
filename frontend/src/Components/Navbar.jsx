import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [openDropdown, setOpenDropdown] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileView, setIsMobileView] = useState(false);

    // Log the dropdown state for debugging
    useEffect(() => {
        console.log("Dropdown state:", openDropdown);
    }, [openDropdown]);

    // Check if the view is mobile
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setIsMobileView(true);
            } else {
                setIsMobileView(false);
                setOpenDropdown(null); // Close dropdown if resized to desktop
            }
        };

        handleResize(); // Initial check
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

   
   // Close dropdown on outside click (only for desktop)
useEffect(() => {
    const handleClickOutside = (event) => {
        if (!isMobileView && !event.target.closest(".dropdown") && !event.target.closest(".mobile-menu-button")) {
            setOpenDropdown(null);
        }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
}, [isMobileView]);


    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        setOpenDropdown(null);
    };

    return (
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 px-4 lg:px-10 py-0 flex items-center justify-between overflow-visible">
            {/* Logo */}
            <div className="flex items-center space-x-3">
                <a href="/" className="flex items-center">
                    <img src="/assests/insighte_logo.png" alt="Insighte Logo" className="h-16 lg:h-20" />
                </a>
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

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-10 text-gray-700">
                <Link to='/' className="text-sm hover:text-purple-700 transition duration-300">HOME</Link>
                <Link to='/about' className="text-sm hover:text-purple-700 transition duration-300">ABOUT</Link>
                <Link to='/blogs' className="text-sm hover:text-purple-700 transition duration-300">BLOGS</Link>

                {/* SERVICES Dropdown (Desktop) */}
                <div className="relative dropdown z-50">
                    <button
                        onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
                        className="text-sm hover:text-purple-700 cursor-pointer transition duration-100 focus:outline-none"
                        aria-expanded={openDropdown === 'services'}
                    >
                        SERVICES
                    </button>

                    {/* Dropdown Content */}
                    <div className={`absolute top-[100%] left-0 mt-2 w-48 bg-white text-black rounded-lg shadow-lg z-50 transform transition-all duration-200 ease-in-out ${
                        openDropdown === 'services' ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                    }`}>
                        <Link to='/homecare' onClick={() => setOpenDropdown(null)} className="block px-4 py-2 hover:bg-gray-200 text-sm">Homecare</Link>
                        <Link to='/shadow-teaching' onClick={() => setOpenDropdown(null)} className="block px-4 py-2 hover:bg-gray-200 text-sm">Shadow Teaching</Link>
                        <Link to='/counselling' onClick={() => setOpenDropdown(null)} className="block px-4 py-2 hover:bg-gray-200 text-sm">Counselling</Link>
                    </div>
                </div>

                <Link to='/contact-us' className="text-sm hover:text-purple-700 transition duration-300">CONTACT US</Link>
            </div>

            {/* Book Appointment (Desktop) */}
            <Link to='/appform' className="hidden lg:block">
                <button className="relative overflow-hidden bg-purple-700 text-white px-6 py-2 rounded-full font-semibold transition-transform duration-300 hover:scale-105 active:scale-95 before:absolute before:inset-0 before:bg-white/20 before:opacity-0 before:rounded-full before:transition-opacity before:duration-300 hover:before:opacity-100">
                    BOOK APPOINTMENT
                </button>
            </Link>

           {/* Mobile Menu */}
<div className={`lg:hidden fixed top-0 left-0 right-0 bottom-0 w-full bg-white/70 backdrop-blur-md z-40 pt-24 pb-6 px-6 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
    <div className="flex flex-col space-y-6 rounded-xl bg-white shadow-xl p-6">
        <Link to='/' onClick={toggleMobileMenu} className="text-lg text-gray-800 font-medium hover:text-purple-700 transition duration-300">HOME</Link>
        <Link to='/about' onClick={toggleMobileMenu} className="text-lg text-gray-800 font-medium hover:text-purple-700 transition duration-300">ABOUT</Link>
        <Link to='/blogs' onClick={toggleMobileMenu} className="text-lg text-gray-800 font-medium hover:text-purple-700 transition duration-300">BLOGS</Link>

        {/* Mobile SERVICES Dropdown */}
        {isMobileView && (
            <div className="flex flex-col">
                <button
                    onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
                    className="text-lg text-gray-800 font-medium hover:text-purple-700 text-left transition duration-300 flex items-center justify-between"
                >
                    SERVICES
                    <svg className={`w-5 h-5 ml-2 transform transition-transform duration-200 ${openDropdown === 'services' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>

                {/* Dropdown animation container */}
                <div className={`transition-all duration-300 ease-in-out overflow-hidden rounded-md bg-purple-50 shadow-inner ${
                    openDropdown === 'services' ? 'max-h-40 mt-2 px-4 py-2' : 'max-h-0'
                }`}>
                    <Link to='/homecare' onClick={toggleMobileMenu} className="block text-gray-600 hover:text-purple-700 py-1 text-base">Homecare</Link>
                    <Link to='/shadow-teaching' onClick={toggleMobileMenu} className="block text-gray-600 hover:text-purple-700 py-1 text-base">Shadow Teaching</Link>
                    <Link to='/counselling' onClick={toggleMobileMenu} className="block text-gray-600 hover:text-purple-700 py-1 text-base">Counselling</Link>
                </div>
            </div>
        )}

        <Link to='/contact-us' onClick={toggleMobileMenu} className="text-lg text-gray-800 font-medium hover:text-purple-700 transition duration-300">CONTACT US</Link>

        <Link to='/appform' onClick={toggleMobileMenu} className="mt-4">
            <button className="w-full relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-full font-semibold transition-transform duration-300 hover:scale-105 active:scale-95 shadow-lg">
                BOOK APPOINTMENT
            </button>
        </Link>
    </div>
</div>

        </nav>
    );
};

export default Navbar;
