import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BlogPage = () => {
  const [query, setQuery] = useState(""); // Search query
  const [visibleCount, setVisibleCount] = useState(9); // Show 9 blogs initially
  const [currentPage, setCurrentPage] = useState(1); // Track current page
  const [blogs, setBlogs] = useState([]); // To hold all blogs
  const [clickedCard, setClickedCard] = useState(null); // Handle clicked blog

  // Fetch blogs from the backend with pagination
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/blogs?page=${currentPage}`);
        setBlogs((prevBlogs) => [...prevBlogs, ...response.data]); // Append new blogs
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, [currentPage]);

  // Filter blogs based on search query
  const filteredBlogs = blogs.filter((blog) =>
    blog.name.toLowerCase().includes(query.toLowerCase())
  );

  // Render blogs - can be filtered or not, depending on search query
  const renderBlogs = (filteredBlogs.length > 0 ? filteredBlogs : blogs)
    .slice(0, visibleCount)
    .map((blog, index) => (
      <Link
        key={blog.id}
        to={`/blogs/${blog.id}`}
        className={`relative ${clickedCard === index ? 'scale-110 transition-all duration-500' : ''} bg-white rounded-3xl shadow-lg hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col justify-between group`}
        onClick={() => setClickedCard(index)}
      >
        <img
          src={blog.main_image}
          alt={blog.name}
          className="w-full h-44 object-cover rounded-t-3xl transition-transform duration-300 transform group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200 bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <span className="text-purple-900 text-lg font-semibold transform translate-y-5 group-hover:translate-y-0 transition-transform duration-300">
            Read More
          </span>
        </div>
        <div className="p-4">
          <h3 className="text-xl md:text-2xl font-extrabold text-purple-900 mb-2 leading-snug">
            {blog.name}
          </h3>
          <p className="text-sm text-purple-600 font-medium">👤 {blog.author_name}</p>
        </div>
      </Link>
    ));

  return (
    <div className="bg-gradient-to-b from-pink-50 via-purple-50 to-white min-h-screen pb-20">
      <div className="text-center py-34 px-4 rounded-b-[4rem] bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 leading-tight">
          Insightful Parenting Tips
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-purple-800 mb-6">
          Our Latest Blogs
        </h2>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mt-4">
          <input
            type="text"
            placeholder="Search by blog title..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-6 py-3 rounded-full border border-purple-300 shadow-md focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white text-purple-800 placeholder-purple-400"
          />
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {renderBlogs}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-6">
        <button
          onClick={() => {
            setCurrentPage((prev) => prev + 1); // Load more blogs
            setVisibleCount((prev) => prev + 9); // Increase visible count
          }}
          className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-pink-200 to-purple-700 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
        >
          Load More
        </button>
      </div>
    </div>
  );
};

export default BlogPage;
