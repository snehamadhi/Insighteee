import { FaFacebookF, FaInstagram, FaLinkedin } from "react-icons/fa";
import {Link} from "react-router-dom";
export default function Footer() {
  return (
    <footer className="bg-[#131A2A] text-white py-8 px-6 md:px-16 text-center flex flex-col items-center">
      <h2 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4">
        insighte
      </h2>
      
      <nav className="flex space-x-8 text-gray-300 text-sm md:text-base mb-4">
        <Link to="/about" className="hover:text-white transition duration-300">About</Link>
        <Link to="/careers" className="hover:text-white transition duration-300">Careers</Link>
        <Link to="/contact-us" className="hover:text-white transition duration-300">Contact</Link>
        <Link to="/blogs" className="hover:text-white transition duration-300">Blogs</Link>
      </nav>

      <div className="flex space-x-4 mb-6">
  <a
    href="https://m.facebook.com/people/Insighte-Childcare/100083033777192/"
    target="_blank"
    rel="noopener noreferrer"
    className="p-2 bg-gray-200 rounded-full hover:bg-gray-400 transition duration-300"
  >
    <FaFacebookF className="text-[#131A2A] text-lg" />
  </a>

  <a
    href="https://www.instagram.com/insighte.childcare?igsh=MWE0aGNsY3I2eGxuaQ=="
    target="_blank"
    rel="noopener noreferrer"
    className="p-2 bg-gray-200 rounded-full hover:bg-gray-400 transition duration-300"
  >
    <FaInstagram className="text-[#131A2A] text-lg" />
  </a>

  <a
    href="https://www.linkedin.com/company/insighte/"
    target="_blank"
    rel="noopener noreferrer"
    className="p-2 bg-gray-200 rounded-full hover:bg-gray-400 transition duration-300"
  >
    <FaLinkedin className="text-[#131A2A] text-lg" />
  </a>
</div>

      <a href="#top" className="fixed bottom-6 right-6 bg-gray-200 p-3 rounded-full shadow-lg hover:bg-gray-400 transition duration-300">
        ⬆
      </a>
    </footer>
  );
}
