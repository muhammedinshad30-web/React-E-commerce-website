import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function OrderPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userdata"));
    if (!user) {
      alert("Please login to view your orders!");
      navigate("/login");
      return;
    }

    axios
      .get(`http://localhost:3000/userdata/${user.id}`)
      .then((res) => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("fetch error:", err);
        setLoading(false);
      });
  }, [navigate]);

  // 🔹 Cancel Order Function (updates status)
  const handleCancelOrder = async (orderId) => {
    const user = JSON.parse(localStorage.getItem("userdata"));
    if (!user) return;

    const confirmCancel = window.confirm("Are you sure you want to cancel this order?");
    if (!confirmCancel) return;
  
    try {
      // Update only the status of the cancelled order
      const updatedOrders = orders.order.map((order) =>
        order.orderId === orderId
          ? { ...order, status: "Cancelled" }
          : order
      );
      console.log(updatedOrders);
      
      setOrders({ ...orders, order: updatedOrders });

      await axios.patch(`http://localhost:3000/userdata/${user.id}`, {
        order: updatedOrders,
      });

      toast.success("Order cancelled successfully");
    } catch (error) {
      console.error("Cancel error:", error);
      toast.info("Failed to cancel order. Please try again.");
    }
  };

  if (loading)
    return <div className="text-center mt-10 text-gray-600">Loading...</div>;

  return (
    // <div className="min-h-screen bg-linear-to-br from-gray-50 to-green-100 p-6 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl max-h-[35em] bg-white shadow-2xl rounded-3xl p-8 overflow-auto"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          📦 My Orders
        </h1>

        {orders.order?.length === 0 ? (
          <div className="text-center text-gray-500">
            You haven't placed any orders yet.
            <div className="mt-4">
              <button
                onClick={() => navigate("/")}
                className="px-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow transition"
              >
                Shop Now 🛍️
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.order.map((order) => (
              <motion.div
                key={order.orderId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="border border-gray-200 rounded-2xl p-5 shadow-sm relative"
              >
                <div className="flex justify-between items-center mb-2">
                  <h2 className="font-bold text-lg text-gray-700">
                    Order Id #{order.orderId}
                  </h2>

                  {/* 🔹 Status Badge */}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === "Cancelled"
                        ? "bg-red-100 text-red-600"
                        : "bg-yellow-100 text-yellow-700"
                      }`}
                  >
                    {order.status || "Pending"}
                  </span>
                </div>

                <p className="text-sm text-gray-500 mb-1">{order.date}</p>
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Address:</span> {order.address}
                </p>

                <div className="border-t border-gray-200 my-3"></div>

                {/* Items List */}
                <div className="space-y-2">
                  {order.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center text-sm"
                    >
                      <p>
                        {item.name}
                        <span className="text-gray-500">(Size {item.size})</span>
                      </p>
                      <p className="text-green-600 font-semibold">
                        ₹{item.price}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 mt-3 pt-2 flex justify-between items-center">
                  <p className="font-semibold text-gray-700">Total</p>
                  <p className="text-green-600 font-bold">₹{order.total}</p>
                </div>

                {/* 🔴 Cancel Button */}
                {order.status!=="Pending"
                  ? null
                  : <div className="text-right mt-4">
                    <button
                      onClick={() => handleCancelOrder(order.orderId)}
                      className={`px-4 py-2 rounded-lg shadow transition bg-red-500 hover:bg-red-600 text-white`}
                    >
                      Cancel Order
                    </button>
                  </div>}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    // </div>
  );
}

export default OrderPage;
