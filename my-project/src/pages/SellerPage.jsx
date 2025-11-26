import React, { useState, useEffect } from "react";
import Products from "../../src/products.json";
import {Link} from "react-router-dom"
import { useAppContext } from "../context/AppContext";

const SellerPage = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const {setIsSeller} = useAppContext();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Use the imported JSON directly
        setProducts(Products);
        setOrders(Products);
      } catch (err) {
        setError("Failed to load seller data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading dashboard...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  const totalSales = Array.isArray(orders)
    ? orders.reduce(
        (sum, order) => sum + (order.quantity ?? 0) * (order.product?.price ?? 0),
        0
      )
    : 0;

  return (
    <div className="max-w-6xl mx-auto p-8 mt-1">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-6">
        🧾 Seller Dashboard
      </h2>

          <Link
  to="/"
  className="bg-green-700 py-2 px-3 rounded-lg hover:bg-green-800 transition text-white block text-center"
  onClick={() => setIsSeller(false)}
>
  Back to home
</Link>

  
      
      
      </div>

      {/* Summary Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white shadow p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold">Total Products</h3>
          <p className="text-2xl font-bold text-green-600">{products.length}</p>
        </div>
        <div className="bg-white shadow p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold">Total Orders</h3>
          <p className="text-2xl font-bold text-blue-600">{orders.length}</p>
        </div>
        <div className="bg-white shadow p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold">Total Sales</h3>
          <p className="text-2xl font-bold text-gray-800">₦{totalSales}</p>
        </div>
      </div>

      {/* Orders Table */}
      <h3 className="text-2xl font-semibold mb-3 text-gray-700">Recent Orders</h3>
      <div className="overflow-x-auto ">
        <table className="min-w-full bg-white shadow rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left py-2 px-3">Product</th>
              <th className="text-left py-2 px-3">Quantity</th>
              <th className="text-left py-2 px-3">Status</th>
              <th className="text-left py-2 px-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={i} className="border-b">
                <td className="py-2 px-3">{o.name ?? "Unnamed"}</td>
                <td className="py-2 px-3">{o.quantity ?? 0}</td>
                <td className="py-2 px-3">
                  <span
                    className={`px-2 py-1 rounded-full text-sm ${
                      o.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : o.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {o.status ?? "Pending"}
                  </span>
                </td>
                <td className="py-2 px-3">
                  ₦{(o.quantity ?? 0) * (o.price ?? 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SellerPage;
