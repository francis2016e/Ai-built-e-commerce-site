import React from 'react'
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAppContext } from '../context/AppContext';
import Login from '../components/Login';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminDashBoardPage from '../pages/AdminDashBoardPage';



const MainLayout = () => {
  const {showUserLogin, user,admin } = useAppContext()
  
  const navigate = useNavigate();

 useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  if(admin){
    return <AdminDashBoardPage/>
  }
 

  return (
    <>
     <Navbar/>
      {showUserLogin ? <Login/> : ""}
       <ToastContainer position="top-right" autoClose={1500} />
      <Outlet/>
      <Footer/>
  

     
   </>
  )
}

export default MainLayout