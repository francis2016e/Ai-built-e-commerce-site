import React from "react";
import DashBoardHeader from "../components/DashBoardHeader";
import Sidebar from "../components/DashBoardSidebar";
import { LayoutDashboard, Package, Heart, Settings } from "lucide-react";

const ClientDashBoardPage = () => {
  const clientLinks = [
    { label: "My Dashboard", path: "/client-dashboard", icon: LayoutDashboard },
    { label: "My Orders", path: "/client/orders", icon: Package },
    { label: "Wishlist", path: "/client/wishlist", icon: Heart },
    { label: "Account Settings", path: "/client/settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar links={clientLinks} />
      <main className="flex-1">
        <DashBoardHeader title="Client Dashboard" />
        <div className="p-8">
          <h2 className="text-3xl font-semibold mb-6 text-emerald-700">
            Welcome back!
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">My Orders</h3>
              <p className="text-emerald-600">Track and manage all your orders easily.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Wishlist</h3>
              <p className="text-emerald-600">View all your saved items.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Profile</h3>
              <p className="text-emerald-600">Edit your personal information.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClientDashBoardPage;
