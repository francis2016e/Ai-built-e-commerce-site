import React from 'react'
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, Package, Settings } from "lucide-react";

const DashBoardSidebar = ({links}) => {
   const location = useLocation();
  return (
   

  
    <aside className="bg-emerald-700 text-white w-64 min-h-screen flex flex-col">
      <div className="text-center py-6 text-2xl font-bold border-b border-emerald-600">
        My<span className="text-yellow-300">Store</span>
      </div>
      <nav className="flex-1 mt-6 space-y-1">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-3 px-6 py-3 text-sm font-medium transition ${
              location.pathname === link.path
                ? "bg-emerald-600"
                : "hover:bg-emerald-600/70"
            }`}
          >
            <link.icon className="w-5 h-5" />
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto px-6 py-4 text-xs text-emerald-200 border-t border-emerald-600">
        © {new Date().getFullYear()} MyStore Inc.
      </div>
    </aside>
  );

  
}

export default DashBoardSidebar