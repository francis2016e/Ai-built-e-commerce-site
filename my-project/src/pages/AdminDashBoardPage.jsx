import React from "react";
import DashBoardHeader from "../components/DashBoardHeader";
import DashBoardSidebar from "../components/DashBoardSidebar";
import { LayoutDashboard, Users, Package, Settings, PlusCircleIcon } from "lucide-react";
import AddProducts from "../components/AddProducts";

const AdminDashBoardPage = () => {
  const adminLinks = [
    { label: "Overview", path: "/seller", icon: LayoutDashboard },
    { label: "Manage Users", path: "/admin/users", icon: Users },
    { label: "Products", path: "/admin/products", icon: Package },
    { label: "Settings", path: "/admin/settings", icon: Settings },
     { label: "add products", path: "/admin/addproducts", icon:   PlusCircleIcon },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashBoardSidebar links={adminLinks} />
      <main className="flex-1">
        <DashBoardHeader title="Admin Dashboard" />
        <div className="p-8">
          <h2 className="text-3xl font-semibold mb-6 text-emerald-700">
            Welcome, Admin!
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Users</h3>
              <p className="text-3xl font-bold text-emerald-600">1,245</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Orders</h3>
              <p className="text-3xl font-bold text-emerald-600">563</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Revenue</h3>
              <p className="text-3xl font-bold text-emerald-600">₦2,450,000</p>
            </div>
          </div>
        </div>
        
      </main>
    </div>
  );
};

export default AdminDashBoardPage;
