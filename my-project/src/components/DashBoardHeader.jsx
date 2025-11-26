import React from 'react'
import { useAppContext } from "../context/AppContext";
import { LogOut } from "lucide-react";
import { useNavigate } from 'react-router-dom';


const DashBoardHeader = ({title}) => {
  const navigate = useNavigate()
  const logout = () =>{
  navigate('/')
  }
      const { user } = useAppContext();

  return (
    <header className="flex justify-between items-center bg-white shadow px-6 py-4 sticky top-0 z-20">
      <h1 className="text-2xl font-semibold text-emerald-700">{title}</h1>
      <div className="flex items-center gap-4">
        <span className="font-medium text-slate-700">
          
        </span>
        {user && (
          <button
            onClick={logout}
            className="flex items-center bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-700 transition"
          >
            <LogOut className="w-4 h-4 mr-1" /> Home
          </button>
        )}
      </div>
    </header>
  );

  
}

export default DashBoardHeader