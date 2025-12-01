import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function OrderSuccessfully() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-green-50 to-gray-100 p-6">
      {/* Success Animation Section */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-2xl rounded-3xl p-10 max-w-md text-center"
      >
        {/* ✅ Green Tick */}
        <motion.div
          initial={{ rotate: -180 }}
          animate={{ rotate: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </motion.div>

        {/* ✅ Text Content */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Order Confirmed 🎉
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase! Your order has been placed successfully.
        </p>

        <div className="border-t border-gray-200 my-4"></div>

        <p className="text-sm text-gray-500 mb-4">
          You’ll receive an email confirmation shortly.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow transition"
          >
            Go to Home 🏠
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl transition"
          >
            View My Orders 📦
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default OrderSuccessfully
