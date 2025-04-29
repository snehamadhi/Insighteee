import React, { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";
import {
  HomeIcon,
  CalendarIcon,
  CheckSquareIcon,
  FileTextIcon,
  MessageCircleIcon,
  ThumbsUpIcon,
  UserIcon
} from "lucide-react";

const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapse = () => setCollapsed(!collapsed);

  const menuItems = [
    { icon: <HomeIcon />, label: "Home", path: "/" },
    { icon: <CalendarIcon />, label: "Sessions", path: "/dashboard/sessions" },
    { icon: <CheckSquareIcon />, label: "Attendance", path: "/dashboard/attendance" },
    { icon: <FileTextIcon />, label: "Report", path: "/dashboard/report" },
    { icon: <MessageCircleIcon />, label: "Query", path: "/dashboard/query" },
    { icon: <ThumbsUpIcon />, label: "Feedback", path: "/dashboard/feedback" },
  ];

  return (
    <div className="flex h-screen">
      <div
        className={`bg-gradient-to-b from-purple-600 to-pink-500 text-white flex flex-col transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
        onMouseEnter={() => setCollapsed(false)}
        onMouseLeave={() => setCollapsed(true)}
      >
        <div className="p-4 font-bold text-xl border-b border-white">
          {!collapsed && "Dashboard"}
        </div>

        <div className="flex-1 p-2 space-y-1">
          {menuItems.map((item, index) => (
            <Link
              to={item.path}
              key={index}
              className="flex items-center p-3 rounded-md transition duration-300 hover:bg-white hover:text-purple-700"
            >
              <div className="text-lg">{item.icon}</div>
              {!collapsed && <span className="ml-4 text-sm font-medium">{item.label}</span>}
            </Link>
          ))}
        </div>

        <div className="p-4 mt-auto border-t border-white relative">
          <div className="flex items-center space-x-2">
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="w-10 h-10 rounded-full border-2 border-white"
            />
            {!collapsed && <span className="text-sm font-semibold">Username</span>}
          </div>
          {collapsed && (
            <div className="absolute bottom-16 left-20 bg-white text-purple-700 px-2 py-1 text-xs rounded shadow-md">
              Username
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 p-10 bg-gray-100 overflow-y-auto">
        <Routes>
          {/* <Route path="home" element={<div>Welcome to your dashboard home</div>} /> */}
          <Route path="sessions" element={<div>Sessions Content</div>} />
          <Route path="attendance" element={<div>Attendance Content</div>} />
          <Route path="report" element={<div>Report Content</div>} />
          <Route path="query" element={<div>Query Content</div>} />
          <Route path="feedback" element={<div>Feedback Content</div>} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
