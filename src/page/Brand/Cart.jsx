import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Cart() {
  let [product, setProduct] = useState([])
  const navigate = useNavigate()

  // json fetch data
  const user = JSON.parse(localStorage.getItem("userdata"))

  useEffect(() => {
    axios.get(`http://localhost:3000/userdata/${user.id}`)
      .then((data) => setProduct(data.data.cart))
      .catch((e) => console.log("fetch data in cart error: ", e)
      )
  }, [])

  // find the totel price
  const total = product.reduce((sum, item) => {
    const cleanPrice = String(item.price).replace(/[^0-9.]/g, "")
    return sum + parseFloat(cleanPrice)
  }, 0);
  
  // remove cart items
  const remove = (id) => {
    axios.get(`http://localhost:3000/userdata/${user.id}`)
    .then((data) => {
      const userdata = data.data.cart
      const newcart = userdata.filter((itm) => itm.id !== id)
      return axios.patch(`http://localhost:3000/userdata/${user.id}`, { cart: newcart })
    })
    
    .then(() => {
      // Update UI
      setProduct((prev) => prev.filter((item) => item.id !== id));
      toast.success("Item removed from cart!");
    })
    .catch((err) => {
      console.error("Error removing item:", err);
    });
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-green-100 p-6">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-6 max-h-[34em] overflow-auto mt-15">
        <h1 className="text-2xl font-bold mb-6 text-center ">🛒 Your Cart</h1>
        <div className=' max-h-[20em] overflow-auto'>
          {product.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b py-4"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  <p className="text-gray-600">₹{item.price}</p>
                </div>
              </div>
              <div className="  space-x-3 ">
                <button onClick={() => remove(item.id)} className='px-2.5 py-1 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-md transition ml-2.5 mt-1.5'>remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center mt-6">
          <h2 className="text-xl font-semibold">Total:</h2>
          <p className="text-xl font-bold text-green-600">₹{total}</p>
        </div>
        <div className=' flex items-center justify-center gap-2'>
          <button onClick={()=>navigate(-1)} className="mt-6 w-[15em]  bg-gray-200 hover:bg-gray-300 py-2 rounded-xl">
            Back
          </button>
          {product.length > 0 ? <button onClick={()=>navigate("/placeorder")} className="mt-6 w-[15em]  bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl">
           Cheque Out 
          </button> : null}
        </div>
      </div>
    </div>
  );
}

export default Cart

