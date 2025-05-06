import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    // Fetch blog details based on the `id`
    const fetchBlog = async () => {
      const response = await fetch(`/api/blogs/${id}`); // Assuming you're fetching data from an API
      const data = await response.json();
      setBlog(data);
    };

    fetchBlog();
  }, [id]); // Runs every time the `id` changes

  if (!blog) {
    return <div>Loading...</div>; // Show loading until blog is fetched
  }

  return (
    <div className="blog-detail-container">
      <div className="expanded-card">
        <img
          src={blog.image}
          alt={blog.title}
          className="expanded-image"
        />
        <h2>{blog.title}</h2>
        <p>{blog.author}</p>
        <p>{blog.date}</p>
        <p>{blog.content}</p>
      </div>
    </div>
  );
};

export default BlogDetail;
