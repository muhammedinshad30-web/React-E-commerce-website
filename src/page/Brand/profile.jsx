import React from 'react'
import { useNavigate } from "react-router-dom";
import OrderPage from './OrderPage';

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("userdata"));
  console.log(user);

  const deletedata = () => {
    const result = window.confirm("Are you sure you want to log out?");
    if (!result) return;
    localStorage.removeItem("userdata");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-gray-100 flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10 p-4 md:p-10">
      
      {/* Profile Card */}
      <div className="bg-white/70 backdrop-blur-md border border-white/30 rounded-2xl shadow-lg p-6 sm:p-8 w-full max-w-xs sm:max-w-sm text-center hover:scale-105 transition-transform duration-300">
        
        {/* Profile Image */}
        <img
          src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
          alt="Profile"
          className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full border-4 border-white shadow-md"
        />

        {/* Name */}
        <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-gray-800">{user?.name}</h2>

        {/* Info Section */}
        <div className="mt-4 space-y-2 text-sm sm:text-base text-gray-700">
          <p><span className="font-semibold">Email:</span> {user?.email}</p>
          <p><span className="font-semibold">User Id:</span> {user?.id}</p>
        </div>

        {/* Logout Button */}
        <button
          onClick={deletedata}
          className="mt-6 px-6 py-2 bg-red-500 text-white font-semibold rounded-full shadow-md hover:bg-red-600 transition-all duration-300"
        >
          Log out
        </button>
      </div>

      {/* Orders Section */}
      <div className="w-full mt-10">
        <OrderPage />
      </div>
    </div>
  );
}

export default Profile;
