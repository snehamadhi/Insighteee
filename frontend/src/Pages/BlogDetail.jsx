import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/blog/${id}`);
        setBlog(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError("An error occurred while fetching the blog details.");
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) return <div className="text-center py-20 text-xl">Loading...</div>;
  if (error) return <div className="text-center py-20 text-red-600">{error}</div>;

  return (
    <div className="bg-gradient-to-b from-pink-50 via-purple-50 to-white min-h-screen pb-12 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Hero Image + Title */}
        <div className="relative w-full h-[60vh] rounded-3xl overflow-hidden shadow-xl my-8">
          <img
            src={blog.main_image}
            alt={blog.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex items-end p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-2xl leading-tight">
              {blog.name}
            </h1>
          </div>
        </div>

        {/* Author Info */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 text-purple-900 font-medium">
          <p className="text-lg">👤 {blog.author_name}</p>
          <p className="text-lg font-light text-gray-600">{new Date(blog.published_at).toLocaleDateString()}</p>
        </div>

        {/* Blog Content */}
        <div className="prose prose-xl max-w-none text-gray-800 space-y-6">
          {/* Blog Post Content */}
          <div 
            dangerouslySetInnerHTML={{ __html: blog.blog_post }} 
            className="blog-content"
          />
        </div>

        {/* Footer Section */}
        <div className="mt-12 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} - {blog.author_name}</p>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
