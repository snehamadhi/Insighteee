import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const BlogDetail = () => {
  const { id } = useParams(); // Get the ID from the URL params
  const [blog, setBlog] = useState(null); // To store the fetched blog data
  const [loading, setLoading] = useState(true); // For loading state
  const [error, setError] = useState(null); // To handle errors

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/blog/${id}`);
        setBlog(response.data); // Assuming the API returns the blog data directly in response.data
        setLoading(false);
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError("An error occurred while fetching the blog details.");
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]); // Trigger the fetch every time the ID changes

  // Show loading state until blog data is fetched
  if (loading) {
    return <div>Loading...</div>;
  }

  // Show error message if there was an issue fetching the blog
  if (error) {
    return <div>{error}</div>;
  }

  // Render the fetched blog details
  return (
    <div className="bg-gradient-to-b from-pink-50 via-purple-50 to-white min-h-screen pb-24 px-4 md:px-16 lg:px-32 animate-fadeIn">
      {/* Hero Image with Gradient Overlay */}
      <div className="relative w-full h-[60vh] rounded-3xl overflow-hidden shadow-2xl my-12">
        <img
          src={blog.main_image}
          alt={blog.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex items-end p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-2xl leading-snug">
            {blog.name}
          </h1>
        </div>
      </div>
  
      {/* Author and Date */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 text-purple-900 font-medium">
        <p className="text-lg">👤 {blog.author_name}</p>
        <p className="text-md text-gray-500 mt-2 md:mt-0">📅 {blog.date}</p>
      </div>
  
      {/* Blog Content */}
      <div className="bg-white rounded-[2rem] shadow-lg p-8 md:p-12 leading-relaxed text-gray-800 prose lg:prose-xl max-w-5xl mx-auto">
        <div
          className="blog-content"
          dangerouslySetInnerHTML={{ __html: blog.blog_post }}
        />
      </div>
    </div>
  );
  
};

export default BlogDetail;
