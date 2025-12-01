import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, ShoppingBag, ListOrdered} from "lucide-react";

function AdminSidebar() {
  return (
    <div className=" fixed left-0 top-0 h-full w-60 bg-gray-900 text-white flex flex-col shadow-lg">
      <div className="p-5 text-2xl font-bold border-b border-gray-700 text-center">
        Admin Panel
      </div>

      <nav className="flex-1 mt-4 flex flex-col gap-2 px-3">
        <NavLink
          to="/adminpage/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition ${
              isActive ? "bg-gray-700" : ""
            }`
          }
        >
          <LayoutDashboard size={20} /> Dashboard
        </NavLink>

        <NavLink
          to="/adminpage/adminusers"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition ${
              isActive ? "bg-gray-700" : ""
            }`
          }
        >
          <Users size={20} /> Users
        </NavLink>

        <NavLink
          to="/adminpage/adminproducts"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition ${
              isActive ? "bg-gray-700" : ""
            }`
          }
        >
          <ShoppingBag size={20} /> Products
        </NavLink>

        <NavLink
          to="/adminpage/adminorders"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg hover:bg-gray-700 transition ${
              isActive ? "bg-gray-700" : ""
            }`
          }
        >
          <ListOrdered size={20} /> Orders
        </NavLink>
      </nav>


    </div>
  );
}

export default AdminSidebar;
