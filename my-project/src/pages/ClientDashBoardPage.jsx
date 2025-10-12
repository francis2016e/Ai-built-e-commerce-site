import React from 'react'
import { useAppContext } from "../context/AppContext";

const ClientDashBoardPage = () => {
  const { user } = useAppContext();
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Welcome, {user?.username} 👋</h1>
      <p className="text-lg mt-3">This is your client dashboard.</p>
    </div>
  );
}

export default ClientDashBoardPage