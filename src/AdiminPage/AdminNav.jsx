import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RiHome2Line } from "react-icons/ri";
import { FaUserCircle } from "react-icons/fa";

function AdminNav() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
                              
  const handleLogout = () => {
    localStorage.removeItem("userdata");
    navigate("/login");
  };

  return (
    <header className="w-full h-18 fixed top-0 left-0 z-50 bg-gray-900 text-white px-4 py-3 flex justify-between items-center shadow">
      {/* Left Side - Logo / Title */}
      <div className="flex items-center gap-3">
        <h1 className="ml-11 md:ml-0 text-lg md:text-xl font-semibold tracking-wide">
          Admin Panel
        </h1>
      </div>

      {/* Right Side - Buttons */}
      <div className="flex items-center gap-1 md:gap-4 relative">
        {/* Home Button */}
        <button
          onClick={() => navigate("/adminpage/dashboard")}
          className="px-3 py-1 rounded-md font-semibold hover:bg-gray-700"
        >
          <RiHome2Line size={20} />
        </button>

        {/* Profile Section */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 px-2 py-1 hover:bg-gray-700 rounded-md"
          >
            <FaUserCircle size={22} />
            <span className="hidden md:block font-medium">Admin</span>
          </button>

          {/* Dropdown Menu */}
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white text-gray-800 rounded-md shadow-lg overflow-hidden">
              <button
                onClick={() => {
                  navigate("/adminpage/adminprofile");
                  setOpen(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                View Profile
              </button>
              <button
                onClick={() => {
                  handleLogout();
                  setOpen(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default AdminNav;
