import React from 'react'
import { useAppContext } from "../context/AppContext";

const AdminDashBoardPage = () => {
    const { user } = useAppContext();
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Admin Panel 👑</h1>
      <p className="text-lg mt-3">Hello {user?.username}, manage products here.</p>
    </div>
  );


}

export default AdminDashBoardPage