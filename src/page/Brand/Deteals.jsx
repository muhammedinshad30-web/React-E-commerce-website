import React, { useEffect, useState, useContext} from 'react'
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { toast } from "react-toastify";
import axios from 'axios';
import { UserContext} from '../../contexte/userContext';

function Deteals() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [fetch, setfetch] = useState(null);
  const [size, setSize] = useState("");
  const {setBuyData} = useContext(UserContext)
  
  // A single product deateals
  useEffect(() => {
    axios
      .get(`http://localhost:3000/products/${id}`)
      .then((res) => setfetch(res.data))
      .catch((e) => console.log("fetch error in details page:", e));
  }, [id]);

  // 🟢 While data not loaded yet, show loading text
  if (!fetch) return <div className="text-center mt-10">Loading...</div>;

  const product = {
    description:
      "Clean and comfy lifestyle sneakers with heritage-inspired design. Lightweight comfort with premium cushioning for everyday style and performance.",
  };

  //  Sed data to cart
  const addcart = () => {
      if (!size) {
         toast.warn("pleace selecte your size!")
        return;
      }
  
      const user = JSON.parse(localStorage.getItem("userdata"));
      if (!user) {
        toast.info("User not logged in!");
        navigate("/register")
        return;
      }
      console.log(user);
      

      axios.get(`http://localhost:3000/userdata/${user.id}`)

        .then((res) => {
          const use = res.data
          const newFetch = fetch.id = Math.random()
          const product = {
            ...fetch,
            size: size,
          };

          const updatedCart = use.cart ? [...use.cart, product] : [product];

          return axios.patch(`http://localhost:3000/userdata/${user.id}`, {
            cart: updatedCart
          });

        })

        .then(() => {
          toast.success(" Product added to cart!");
        })

        .catch((err) => {
          console.log("Error adding to cart:", err);
        });
    };

    const addPlaceOrder =()=>{
      if(!size){
        toast.info("pleace slect size")
        return;
      }
      setBuyData({...fetch,size:size})
      navigate("/placeorder")
    }

    return (
      <div className="min-h-screen bg-linear-to-br from-green-50 to-gray-100 flex items-center justify-center py-13 px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row"
        >
          {/* 🟢 Product Image */}
          <div className="md:w-1/2 bg-gray-100">
            <img
              src={fetch.image}           // 🟢 Works now: fetch is an object
              alt={fetch.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Product Details */}
          <div className="md:w-1/2 p-8 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {fetch.name}
              </h1>
              <p className="text-sm text-gray-500 mb-4">Brand: {fetch.brand}</p>
              <p className="text-2xl text-green-600 font-semibold mb-6">
                MRP : ₹{fetch.price}
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                {product.description}
              </p>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Select Size
                </label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 mb-2 py-2 w-[4.6em] focus:outline-none focus:ring-2 focus:ring-green-400"
                >
                  <option value="">Size</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigate(-1)}
                className="px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl transition"
              >
                ← Back
              </button>
              <button onClick={addcart} className="px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl shadow-md transition">
                Add to Cart 🛒
              </button>
              <button onClick={addPlaceOrder} className="px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-white rounded-xl shadow-md transition">
                Buy
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  export default Deteals;
