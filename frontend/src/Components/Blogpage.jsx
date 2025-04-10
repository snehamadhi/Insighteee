import React, { useState } from "react";

const BlogPage = () => {
  console.log("✅ BlogPage component loaded");

  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim()) {
      window.location.href = `/docs-search.html?query=${encodeURIComponent(query)}`;
    }
  };

  const blogs = [
    {
      title: "How to Choose the Best Counselor for Your Child’s Needs",
      author: "Ishani Nayak",
      date: "April 3, 2025",
      // image: "https://images.unsplash.com/photo-children-talking",
      // link: "https://yourdomain.com/blogs/counselor-for-child"
    },
    {
      title: "Managing Anxiety in Children: Helping Your Child Find Calm",
      author: "Sejal P Sajeev",
      date: "April 3, 2025",
      // image: "https://images.unsplash.com/photo-anxious-child",
      // link: "https://yourdomain.com/blogs/managing-anxiety"
    },
    {
      title: "Understanding Autism: A Parent’s Guide to Support and Care",
      author: "Ritika Sharma",
      date: "April 2, 2025",
      // image: "https://images.unsplash.com/photo-autism-guide",
      // link: "https://yourdomain.com/blogs/understanding-autism"
    },
    {
      title: "Empowering Neurodivergent Kids Through Positive Parenting",
      author: "Rahul Mehta",
      date: "April 1, 2025",
      // image: "https://images.unsplash.com/photo-positive-parenting",
      // link: "https://yourdomain.com/blogs/positive-parenting"
    },
    {
      title: "Routine and Structure for Children with ADHD",
      author: "Ananya Roy",
      date: "March 30, 2025",
      // image: "https://images.unsplash.com/photo-adhd-routine",
    //   link: "https://yourdomain.com/blogs/adhd-routine"
     },
    {
      title: "Navigating Sensory Sensitivities at Home and School",
      author: "Vikram Patel",
      date: "March 28, 2025",
      // image: "https://images.unsplash.com/photo-sensory-home-school",
      // link: "https://yourdomain.com/blogs/sensory-sensitivities"
    },
    {
      title: "Supporting Emotional Regulation in Neurodivergent Kids",
      author: "Divya Kulkarni",
      date: "March 27, 2025",
      // image: "https://images.unsplash.com/photo-emotional-regulation",
      // link: "https://yourdomain.com/blogs/emotional-regulation"
    },
    {
      title: "Creating Inclusive Classrooms for All Learners",
      author: "Nikhil Arora",
      date: "March 25, 2025",
      // image: "https://images.unsplash.com/photo-inclusive-classroom",
      // link: "https://yourdomain.com/blogs/inclusive-classroom"
    },
    {
      title: "Therapies and Interventions: What Works Best?",
      author: "Pooja Singh",
      date: "March 22, 2025",
      // image: "https://images.unsplash.com/photo-therapies-intervention",
      // link: "https://yourdomain.com/blogs/therapies-interventions"
    },
    {
      title: "Balancing Screen Time for Neurodivergent Children",
      author: "Arjun Desai",
      date: "March 20, 2025",
      // image: "https://images.unsplash.com/photo-screen-time",
      // link: "https://yourdomain.com/blogs/screen-time-balance"
    },
    {
      title: "Helping Your Child Thrive in Social Settings",
      author: "Neha Kapoor",
      date: "March 18, 2025",
      // image: "https://images.unsplash.com/photo-social-skills",
      // link: "https://yourdomain.com/blogs/social-skills"
    },
    {
      title: "Developing Communication Skills in Neurodivergent Children",
      author: "Rohan Das",
      date: "March 15, 2025",
      // image: "https://images.unsplash.com/photo-communication-skills",
      // link: "https://yourdomain.com/blogs/communication-skills"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-pink-50 via-purple-50 to-white min-h-screen pb-20">
      <div className="text-center py-24 px-4 rounded-b-[4rem] bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200">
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
            placeholder="Search documents..."
            className="w-full px-4 py-3 rounded-lg border border-purple-200 text-purple-900 focus:ring-2 focus:ring-pink-400 focus:outline-none bg-white shadow-sm"
          />
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 font-semibold px-6 py-3 rounded-lg shadow-md transition"
          >
            Search
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {blogs.map((blog, index) => (
          <a
            key={index}
            href={blog.link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col justify-between"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-44 object-cover rounded-t-3xl"
            />
            <div className="p-4">
              <p className="text-xs text-gray-400 mb-1">📅 {blog.date}</p>
              <h3 className="text-base font-bold text-purple-900 mb-2 leading-tight">
                {blog.title}
              </h3>
              <p className="text-sm text-purple-600 font-medium">👤 {blog.author}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
