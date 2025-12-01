import React, { useEffect, useState } from "react";
import { useFetch } from "../../contexte/useFetch";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function AdminProducts() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([]);
  const [user,setuser] =([])
  const [selectProducte, setSelectProducte] = useState();
  const [showEdit, setShowEdit] = useState(false);
  const { jsonData} = useFetch();
  
  useEffect(() => {
    setProducts(jsonData)
  }, [jsonData])

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/products/${id}`);
      toast.success("Product delete successfully!");
      setProducts(products.filter((p) => p.id !== id));

    } catch (e) {
      console.log("delete data erro ", e)
    }
  };

  // Edit section 
  const handleEdit = (id) => {
    const product = products.find((p)=>p.id === id);
    setSelectProducte(product);
    setShowEdit(true)
  }

  const handleUpdate = async (id) => {
    try {
      await axios.patch(`http://localhost:3000/products/${id}`, selectProducte);

      setProducts((prev) =>
        prev.map((p) => (p.id === id ? selectProducte : p))
      );

      setShowEdit(false);
      toast.success("Product updated successfully!");
    } catch (err) {
      console.error("Error updating product:", err);
    }
  };

  return (
    <div className="mt-20 bg-white p-4 md:p-6 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">All Products</h2>
        <button onClick={() => navigate("/adminpage/adminaddproduct")} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium">
          + Add Product
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 border-b">Image</th>
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Brand</th>
              <th className="p-3 border-b">Price</th>
              {/* <th className="p-3 border-b">Stock</th> */}
              <th className="p-3 border-b text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="p-3 border-b">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-12 h-12 object-cover rounded-md"
                  />
                </td>
                <td className="p-3 border-b">{p.name}</td>
                <td className="p-3 border-b">{p.brand}</td>
                <td className="p-3 border-b">₹{p.price}</td>
                {/* <td className="p-3 border-b">{p.stock}</td> */}
                <td className="p-3 border-b text-center space-x-2">
                  <button onClick={() => handleEdit(p.id)} className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm">
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-4 text-gray-500 italic"
                >
                  No products found
                </td>
              </tr>
            )}

            {showEdit === true
            ? (  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
    <div className="bg-white p-6 rounded-lg shadow-xl w-[400px]">
      <h3 className="text-lg font-semibold mb-4">Edit Product</h3>

      <input
        type="text"
        name="name"
        value={selectProducte.name}
        placeholder="Edit Name"
        onChange={(e) =>
          setSelectProducte({ ...selectProducte, name: e.target.value })
        }
        className="border rounded w-full px-2 py-1 mb-2"
      />
      <input
        type="text"
        name="price"
        value={selectProducte.price}
        placeholder="Edit Price"
        onChange={(e) =>
          setSelectProducte({ ...selectProducte, price: e.target.value })
        }
        className="border rounded w-full px-2 py-1 mb-2"
      />
      <input
        type="text"
        name="brand"
        placeholder="Edit Brand"
        value={selectProducte.brand}
        onChange={(e) =>
          setSelectProducte({ ...selectProducte, brand: e.target.value })
        }
        className="border rounded w-full px-2 py-1 mb-2"
      />

      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowEdit(false)}
          className="bg-gray-300 px-4 py-1 rounded"
        >
          Cancel
        </button>
        <button
          onClick={() => handleUpdate(selectProducte.id)}
          className="bg-blue-600 text-white px-4 py-1 rounded"
        >
          Save
        </button>
      </div>
    </div>
  </div>) : null }
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminProducts;
