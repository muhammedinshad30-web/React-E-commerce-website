import React, { useContext, useState } from 'react'
import { FiShoppingCart } from "react-icons/fi";
import { NavLink } from 'react-router-dom';
import { CgProfile } from "react-icons/cg";
import { UserContext } from '../contexte/userContext';
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { RiHome2Line } from "react-icons/ri";

function NaveBar() {
  const { setSearch } = useContext(UserContext);
  const [menuOpen, setMenuOpen] = useState(false);

  function check() {
    const userData = localStorage.getItem("userdata");
     if (userData) {
    return "/profile";
  } else {
    return "/register";
  }
  }

  function checking() {
    const userData = localStorage.getItem("userdata");
    return userData ? "/cart" : "/register";
  }

  return (
    <div>
      <nav className="fixed top-0 left-0 flex justify-between items-center bg-[#fafafa] px-4 md:px-16 py-3 z-50 text-black w-full shadow-[0_0_7px_black]">

        {/* 🏠 Logo */}
        <h2 className="text-[18px] md:text-[24px] font-bold whitespace-nowrap">
          <NavLink to={"/"}>ShoeCart</NavLink>
        </h2>

        {/* 🔍 Right Side */}
        <div className="flex items-center gap-2 md:gap-6">

          {/* Search Box (smaller in mobile) */}
          <input
            type="text"
            name="search"
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-[7em] sm:w-[9em] md:w-[14em] py-1.5 md:py-2 pl-3 pr-3 rounded-2xl shadow-md 
            focus:outline-none focus:ring-1 focus:ring-blue-300 text-gray-700 placeholder-gray-400 text-sm md:text-base"
          />

          {/* Brand Dropdown (hidden in mobile) */}
          <div
            className="hidden md:flex items-center cursor-pointer text-[16px] md:text-[18px] font-semibold"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Brand {menuOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </div>

          {/* Icons */}
          <NavLink to={"/"} className="text-[22px] md:text-[23px] hover:text-blue-600">
            <RiHome2Line />
          </NavLink>

          <NavLink to={check()} className="text-[20px] md:text-[22px] hover:text-blue-600">
            <CgProfile />
          </NavLink>

          <NavLink to={checking()} className="text-[20px] md:text-[22px] hover:text-blue-600">
            <FiShoppingCart />
          </NavLink>
        </div>
      </nav>

      {/* Dropdown Menu */}
      {menuOpen && (
        <div
          className="fixed top-[68px] right-48 w-[7em] bg-[#fafafa] shadow-[0_0_10px_black]
          flex flex-col items-center py-4 gap-2 text-[15px] md:text-lg font-medium rounded-[7px] cursor-pointer z-60"
        >
          <NavLink to="/nike" onClick={() => setMenuOpen(false)}>Nike</NavLink>
          <NavLink to="/adidas" onClick={() => setMenuOpen(false)}>Adidas</NavLink>
          <NavLink to="/newbalance" onClick={() => setMenuOpen(false)}>New Balance</NavLink>
          <NavLink to="/puma" onClick={() => setMenuOpen(false)}>Puma</NavLink>
        </div>
      )}
    </div>
  )
}

export default NaveBar;
