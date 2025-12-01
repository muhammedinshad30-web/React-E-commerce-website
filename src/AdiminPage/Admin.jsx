import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import AdminNav from "./AdminNav";
import Dashboard from "./page/Dashboard";
import AdminOrders from "./page/AdminOrders";
import AdminUsers from "./page/AdminUsers";
import AdminProducts from "./page/AdminProducts";
import AdminSidebar from "./AdminSideBar";
import AddProduct from "./page/AdminAddProducte";
import ProductEdit from "./page/ProductEdit";
import AdminProfile from "./page/AdminProfile";

function Admin() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Navbar */}
      <AdminNav onMenuClick={toggleSidebar} />

      {/* Sidebar + Main Content */}
      <div className="flex flex-1 relative">

          <AdminSidebar  />
      
        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={closeSidebar}
          ></div>
        )}

        {/* Right Side Content */}
        <div className="flex-1 lg:ml-60 w-full p-3 sm:p-4 lg:p-6 overflow-auto">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="adminorders" element={<AdminOrders />} />
            <Route path="adminusers" element={<AdminUsers />} />
            <Route path="adminproducts" element={<AdminProducts />} />
            <Route path="adminaddproduct" element={<AddProduct />} />
            <Route path="editproduct" element={<ProductEdit />} />
            <Route path="adminprofile" element={<AdminProfile />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default Admin;