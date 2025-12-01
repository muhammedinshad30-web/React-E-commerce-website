import React from "react";
import { ShoppingBag, Users, Package, IndianRupee } from "lucide-react";
import { useFetch } from "../../contexte/useFetch";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const { userData, jsonData } = useFetch()
  const user = userData.slice(1,);
  const productData = jsonData;
  const totalOrders = user.map((item) => item.order.length)
  const order = user.map((item)=>item.order.reduce((a,b)=>b.status === "Cancelled" || b.status === "Pending" ?a + 0: a+ b.total,0)).reduce((a,b)=>a+b,0);
  console.log(totalOrders);
  
   const chartData = userData
    .filter((item) => item.id !== "admin") // exclude admin account
    .map((user) => ({
      name: user.name,
      user: user.order ? user.order.length : 0, // count user
      totalSpent: user.order
        ? user.order.reduce((sum, ord) => sum + (ord.total || 0), 0)
        : 0, // total money spent
    }));

  return (
    <div className="min-h-screen mt-20 p-4 bg-gray-50">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white shadow-md rounded-lg p-4 flex items-center justify-between" >
          <div >
            <p className="text-gray-500 text-sm">Total Orders</p>
            <h2 className="text-2xl font-bold text-gray-800">{totalOrders.reduce((a, b) => a + b, 0)}</h2>
          </div>
          <ShoppingBag className="text-green-600" size={30} />
        </div>

        <div className="bg-white shadow-md rounded-lg p-4 flex items-center justify-between" >
          <div>
            <p className="text-gray-500 text-sm">Total Users</p>
            <h2 className="text-2xl font-bold text-gray-800">{user.length}</h2>
          </div>
          <Users className="text-blue-600" size={30} />
        </div>

        <div className="bg-white shadow-md rounded-lg p-4 flex items-center justify-between" >
          <div>
            <p className="text-gray-500 text-sm">Products</p>
            <h2 className="text-2xl font-bold text-gray-800">{productData.length}</h2>
          </div>
          <Package className="text-orange-500" size={30} />
        </div>

        <div className="bg-white shadow-md rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Revenue</p>
            <h2 className="text-2xl font-bold text-gray-800">₹ {order}</h2>
          </div>
          <IndianRupee className="text-purple-600" size={30} />
        </div>
      </div>

       {/* Chart container */}
      <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-3xl mx-auto mt-10">
      <h2 className="text-xl font-semibold mb-4 text-center">
        User Orders Overview
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0"/>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="user"
            stroke="#2563eb"
            strokeWidth={3}
            dot={{ fill: "#2563eb" }}
            name="Number of Orders"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
    </div>
  );
}

export default Dashboard;
