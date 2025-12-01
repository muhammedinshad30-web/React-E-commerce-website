import React, { useEffect, useState } from "react";
import { useFetch } from "../../contexte/useFetch";
import axios from "axios";

function AdminUsers() {
  const { userData } = useFetch();
  const [user, setuser] = useState([]);

  useEffect(() => {
    if (userData && userData.length > 0) {
      setuser(userData.slice(1));
    }
  }, [userData]);

  const handleblock = async (userId) => {
    try {
      await axios.patch(`http://localhost:3000/userdata/${userId}`, {
        status: "block",
      });
      setuser(user.map(u => u.id === userId ? { ...u, status: "block" } : u));
    } catch (err) {
      console.error("Error blocking user:", err);
    }
  };

  const handleunblock = async (userId) => {
    try {
      await axios.patch(`http://localhost:3000/userdata/${userId}`, {
        status: "active",
      });
      setuser(user.map(u => u.id === userId ? { ...u, status: "active" } : u));
    } catch (err) {
      console.error("Error unblocking user:", err);
    }
  };

  const handldelete = async (userId) => {
    try {
      await axios.delete(`http://localhost:3000/userdata/${userId}`);
      setuser(user.filter((u) => u.id !== userId));
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  return (
    <div className="mt-20 bg-white p-4 md:p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">All Users</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 border-b">#</th>
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Email</th>
              <th className="p-3 border-b">Orders</th>
              <th className="p-3 border-b">Status</th>
              <th className="p-3 border-b text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {user.length > 0 ? (
              user.map((u, index) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="p-3 border-b">{index + 1}</td>
                  <td className="p-3 border-b">{u.name}</td>
                  <td className="p-3 border-b">{u.email}</td>
                  <td className="p-3 border-b">{u.order?.length || 0}</td>
                  <td className="p-3 border-b">{u.status}</td>
                  <td className="p-3 border-b text-center">
                    <button
                      onClick={() => handldelete(u.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
                    >
                      Delete
                    </button>
                    {u.status === "active" ? (
                      <button
                        onClick={() => handleblock(u.id)}
                        className="bg-red-400 hover:bg-red-500 text-white px-3 py-1 rounded-md text-sm ml-2"
                      >
                        Block
                      </button>
                    ) : (
                      <button
                        onClick={() => handleunblock(u.id)}
                        className="bg-green-400 hover:bg-green-500 text-white px-3 py-1 rounded-md text-sm ml-2"
                      >
                        Unblock
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminUsers;
