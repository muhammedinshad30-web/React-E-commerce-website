import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-linear-to-br from-gray-900 to-black text-gray-300 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center sm:text-left">
        
        {/* 🏷️ Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">MyWebsite</h2>
          <p className="text-sm leading-6 text-gray-400 max-w-sm mx-auto sm:mx-0">
            Step into style with confidence.  
            Latest trends, top brands & comfort — all in one place.
          </p>
        </div>

        {/* ⚡ Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><NavLink to="/nike" className="hover:text-white transition">Nike</NavLink></li>
            <li><NavLink to="/adidas" className="hover:text-white transition">Adidas</NavLink></li>
            <li><NavLink to="/puma" className="hover:text-white transition">Puma</NavLink></li>
            <li><NavLink to="/newbalance" className="hover:text-white transition">New Blance</NavLink></li>
          </ul>
        </div>

        {/* 🧾 Support */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2 text-gray-400">
            <li><NavLink className="hover:text-white transition">About Us</NavLink></li>
            <li><NavLink className="hover:text-white transition">Contact</NavLink></li>
            <li><NavLink className="hover:text-white transition">FAQs</NavLink></li>
            <li><NavLink className="hover:text-white transition">Privacy Policy</NavLink></li>
          </ul>
        </div>

        {/* 🌐 Social Media */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex justify-center sm:justify-start gap-4 mt-3 flex-wrap">
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-blue-600 transition duration-300">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-pink-600 transition duration-300">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-sky-500 transition duration-300">
              <FaTwitter />
            </a>
            <a href="#" className="p-2 rounded-full bg-gray-800 hover:bg-red-600 transition duration-300">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* 🔥 Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()}{" "}
        <span className="text-white font-semibold">MyWebsite</span>. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
