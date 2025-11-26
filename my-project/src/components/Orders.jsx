import React from 'react'
import { useState, useEffect } from "react";
import axios from "axios";

const Orders = () => {
  
    const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch orders from backend when component loads
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders");
        setOrders(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return <p className="text-center mt-10 text-lg">Loading your orders...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-600">{error}</p>;
  }

  return (
    <div className="max-w-5xl mx-auto mt-10 p-4">
      <h2 className="text-3xl font-bold text-green-700 text-center mb-6">
        🛒 My Orders
      </h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-600">You haven’t placed any orders yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white shadow-md rounded-lg p-4 border hover:shadow-lg transition"
            >
              <img
                src={order.product.image}
                alt={order.product.name}
                className="h-48 w-full object-cover rounded-md"
              />
              <h3 className="text-lg font-semibold mt-3">{order.product.name}</h3>
              <p className="text-gray-600">Quantity: {order.quantity}</p>
              <p className="text-gray-600">Price: ₦{order.product.price}</p>
              <p className="text-gray-800 font-semibold">
                Total: ₦{order.quantity * order.product.price}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Ordered on: {new Date(order.createdAt).toLocaleDateString()}
              </p>

              <span
                className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium ${
                  order.status === "Delivered"
                    ? "bg-green-100 text-green-700"
                    : order.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {order.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  
  )
}

export default Orders