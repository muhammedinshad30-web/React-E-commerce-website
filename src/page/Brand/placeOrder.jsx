import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import { UserContext } from "../../contexte/userContext";
import { toast } from "react-toastify";

function PlaceOrder() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const { buyData } = useContext(UserContext);
  console.log(buyData);

  // 🛒 If a single product is passed through buyData, use that as cart
  useEffect(() => {
    if (buyData && Object.keys(buyData).length > 0) {
      setCart([buyData]);
    }
  }, [buyData]);

  // 🧠 Load user + cart data
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userdata"));
    if (!userData) {
      toast.warn("Please login first!");
      navigate("/login");
      return;
    }

    setUser(userData);

    // Get user's cart data from json-server only if not buying single product
    axios
      .get(`http://localhost:3000/userdata/${userData.id}`)
      .then((res) => {
        if (
          res.data.cart &&
          res.data.cart.length > 0 &&
          (!buyData || Object.keys(buyData).length === 0)
        ) {
          setCart(res.data.cart);
        }
      })
      .catch((err) => console.log("Cart fetch error:", err));
  }, [navigate, buyData]);

  // 💰 Calculate total
  const total = cart.reduce((sum, item) => {
    const cleanPrice = String(item.price).replace(/[^0-9.]/g, "");
    return sum + parseFloat(cleanPrice || 0);
  }, 0);

  // 🚀 Handle Place Order
  const handlePlaceOrder = () => {
    if (!address.trim()) {
      toast.warn("Please enter delivery address!");
      return;
    }

    const orderData = {
      orderId: Math.floor(Math.random() * 1000000),
      items: cart,
      address,
      total,
      status: "Pending",
      date: new Date().toLocaleString(),
    };

    axios
      .get(`http://localhost:3000/userdata/${user.id}`)
      .then((res) => {
        const oldOrders = res.data.order || [];
        const oldCart = res.data.cart || [];

        const updatedOrder = [...oldOrders, orderData];

        // 🧹 If it's a direct buy, don't keep product in cart
        const updatedCart =
          buyData && Object.keys(buyData).length > 0 ? oldCart : [];

        return axios.patch(`http://localhost:3000/userdata/${user.id}`, {
          order: updatedOrder,
          cart: updatedCart,
        });
      })
      .then(() => {
        navigate("/ordersuccess");
      })
      .catch((err) => console.log("Order place error:", err));
  };

  // 🧱 UI
  return (
    <div className="border-2 min-h-screen bg-linear-to-br from-gray-50 to-green-100 flex items-center justify-center py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-3xl"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          🛍️ Place Your Order
        </h1>

        {/* 🧾 Cart Items */}
        <div className="mb-6 max-h-64 overflow-y-auto border border-gray-200 rounded-lg p-4">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-2"
              >
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  {item.size && (
                    <p className="text-sm text-gray-500">Size: {item.size}</p>
                  )}
                </div>
                <p className="text-green-600 font-semibold">₹{item.price}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">
              🛒 No items in cart
            </p>
          )}
        </div>

        {/* 📦 Address Input */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Delivery Address
          </label>
          <textarea
            rows="3"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Enter your delivery address..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          ></textarea>
        </div>

        {/* 💰 Total */}
        <div className="flex justify-between text-lg font-semibold mb-6">
          <p>Total:</p>
          <p className="text-green-600">₹{total}</p>
        </div>

        {/* 🔘 Buttons */}
        <div className="flex justify-end gap-4">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl transition"
          >
            ← Back
          </button>
          <button
            onClick={handlePlaceOrder}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow transition"
          >
            Place Order ✅
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default PlaceOrder;
