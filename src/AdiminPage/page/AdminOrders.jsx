import React from "react";
import { useFetch } from "../../contexte/useFetch";
import axios from "axios";
import { toast } from "react-toastify";

function AdminOrders() {
  const { userData } = useFetch();
  const userdata = Array.isArray(userData) ? userData.slice(1) : [];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "text-green-600 bg-green-100";
      case "Pending":
        return "text-yellow-600 bg-yellow-100";
      case "Cancelled":
        return "text-red-600 bg-red-100";
      case "Processing":
        return "text-blue-600 bg-blue-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  // ✅ confirm order handler

const handleConfirm = async (userId, orderId) => {
  try {
    console.log(`Confirming order ${orderId} for user ${userId}`);

    // Fetch user first (to get their full data)
    const res = await axios.get(`http://localhost:3000/userdata/${userId}`);
    const user = res.data;

    // Update that user’s specific order
    const updatedOrders = user.order.map((o) =>
      o.orderId === orderId ? { ...o, status: "Delivered" } : o
    );

    // PATCH or PUT the updated user data back
    await axios.patch(`http://localhost:3000/userdata/${userId}`, {
      order: updatedOrders,
    });

    toast.success("Order confirmed successfully");
  } catch (err) {
    console.error("Error confirming order:", err);
  }
};


  return (
    <div className=" mt-20 min-h-screen p-4 bg-gray-50">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Orders</h1>

      <div className="bg-white shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm text-gray-700">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="text-left py-3 px-4">Order ID</th>
              <th className="text-left py-3 px-4">Customer</th>
              <th className="text-left py-3 px-4">Date</th>
              <th className="text-left py-3 px-4">Amount</th>
              <th className="text-left py-3 px-4">Status</th>
              <th className="text-left py-3 px-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {userdata.map((user) =>
              user.order.map((order, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4 font-medium">{order.orderId}</td>
                  <td className="py-2 px-4">{user.name}</td>
                  <td className="py-2 px-4">{order.date}</td>
                  <td className="py-2 px-4">
                    ₹
                    {order.items
                      .reduce((sum, item) => {
                        const cleanPrice = String(item.price).replace(/[^0-9.]/g, "")
                        return sum + parseFloat(cleanPrice)
                      }, 0).toLocaleString()
                    }
                  
                  </td>
                  <td className="py-2 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-2 px-4">
                    {order.status !== "Delivered" && order.status !== "Cancelled" ? (
                      <button
                        onClick={() => handleConfirm(user.id, order.orderId)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-xs font-semibold"
                      >
                        Confirm
                      </button>
                    ) : (
                      <span className="text-gray-400 text-xs italic">
                        {order.status === "Delivered" ? "Completed" : "cancelled"} 
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminOrders;
