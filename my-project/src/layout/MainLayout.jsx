import React from 'react'
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAppContext } from '../context/AppContext';
import Login from '../components/Login';

const MainLayout = () => {
  const {showUserLogin} = useAppContext()
  return (
    <div>
      <Navbar/>
      {showUserLogin ? <Login/> : ""}
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default MainLayout