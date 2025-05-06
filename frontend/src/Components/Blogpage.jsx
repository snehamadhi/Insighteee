import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BlogPage = () => {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(9); // Show 9 blogs initially
  const [currentPage, setCurrentPage] = useState(1); // Track the current page
  const [blogs, setBlogs] = useState([]);
  const [totalBlogs, setTotalBlogs] = useState(0); // To track the total number of blogs
  const [clickedCard, setClickedCard] = useState(null); // Define clickedCard state

  // Fetch blogs from the backend with pagination
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/blogs?page=${currentPage}`);
        console.log(response)
        setBlogs(response.data.blogs); // Assuming response data contains 'blogs' array
        setTotalBlogs(response.data.totalBlogs); // Assuming response data contains the total count
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, [currentPage]);

  // // Filter blogs based on search query
  // const filteredBlogs = blogs.filter((blog) =>
  //   (blog.title && blog.title.toLowerCase().includes(query.toLowerCase())) ||
  //   (blog.author && blog.author.toLowerCase().includes(query.toLowerCase()))
  // );

  // Load more blogs (next page)
  const loadMoreBlogs = () => {
    setVisibleCount((prevCount) => prevCount + 6);
    setCurrentPage(currentPage + 1); // Move to next page
  };

  return (
    <div className="bg-gradient-to-b from-pink-50 via-purple-50 to-white min-h-screen pb-20">
      <div className="text-center py-34 px-4 rounded-b-[4rem] bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 leading-tight">
          Insightful Parenting Tips
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-purple-800 mb-6">
          Our Latest Blogs
        </h2>

        <div className="mt-6 max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blogs by title or author..."
            className="w-full px-4 py-3 rounded-lg border border-purple-200 text-purple-900 focus:ring-2 focus:ring-pink-400 focus:outline-none bg-white shadow-sm"
          />
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
        {blogs.map((blog, index) => (
         <Link
            key={index}
            to={`/blogs/${blog.id}`}
            className={`relative ${clickedCard === index ? 'scale-110 transition-all duration-500' : ''} bg-white rounded-3xl shadow-lg hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col justify-between group`}
            onClick={() => setClickedCard(index)}
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-44 object-cover rounded-t-3xl transition-transform duration-300 transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200 bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-purple-900 text-lg font-semibold transform translate-y-5 group-hover:translate-y-0 transition-transform duration-300">
                Read More
              </span>
            </div>
            <div className="p-4">
              <p className="text-xs text-gray-400 mb-1">📅 {blog.date}</p>
              <h3 className="text-xl md:text-2xl font-extrabold text-purple-900 mb-2 leading-snug">
                {blog.title}
              </h3>
              <p className="text-sm text-purple-600 font-medium">👤 {blog.author}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* ✅ Centered "Load More" Button OUTSIDE the grid */}
      {/* {filteredBlogs.length > visibleCount && (
        <div className="flex justify-center mt-0 mb-16">
          <button
            onClick={loadMoreBlogs}
            className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-pink-200 to-purple-700 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Load More
          </button>
        </div>
      )} */}
    </div>
  );
};

export default BlogPage;
