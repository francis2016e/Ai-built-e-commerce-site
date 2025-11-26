import React, { useState } from "react";
import {
  ShoppingCart,
  Plus,
  Minus,
  X,
  Menu,
  ChefHat,
  LogIn,
  User,
} from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { NavLink, Link, useNavigate } from "react-router-dom";
import SearchTerm from "./SearchTerm.jsx";

const Navbar = () => {
  const {
    cart,
    cartItemCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    isCartOpen,
    setIsCartOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    user,
    setUser,
    showUserLogin,
    setShowUserLogin,
  
  } = useAppContext();

  const navigate = useNavigate();

  

  const handleUserClick = () => {
    if (!user) {
      navigate("/login");
    } else if (user.role === "admin") {
      navigate("/admin-dashboard");
    } else if (user.role === "client") {
      navigate("/client-dashboard");
    }
  };

  const showActive = ({ isActive }) =>
    isActive
      ? "text-emerald-600 font-semibold border-b-2 border-emerald-600"
      : "text-slate-700 hover:text-emerald-600 transition-colors font-medium";

  const mobileShowActive = ({ isActive }) =>
    isActive
      ? "bg-emerald-600 text-white font-semibold rounded-md px-3 py-2"
      : "text-slate-700 hover:bg-emerald-100 rounded-md px-3 py-2 transition";

      const logout = () => {
    setUser(null);
      localStorage.removeItem("user");
    navigate("/");
  };

  const showLogout = ()=>{
    "bg-white w-20 h-20"
  }

  return (
    <>
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <ChefHat className="w-7 h-7 text-emerald-600" />
              <Link
                to="/"
                className="text-2xl font-bold text-slate-800 hover:text-emerald-600 transition-colors"
              >
                FreshMarket
              </Link>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-8">
              <NavLink to="/" className={showActive}>
                Home
              </NavLink>
              <NavLink to="products" className={showActive}>
                Products
              </NavLink>
              <NavLink to="about" className={showActive}>
                About
              </NavLink>
              <NavLink to="contact" className={showActive}>
                Contact
              </NavLink>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-3">
              {/* Search hidden on mobile */}
              <div className="hidden sm:block">
                <SearchTerm />
              </div>

              {/* Cart Icon */}
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative p-2 text-slate-700 hover:text-emerald-600 transition"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>

              {/* User / Login */}
              {user ? (
                <>
               
                
                <button
                  onClick={handleUserClick}
                  className="p-2 rounded-full hover:bg-emerald-100 transition"
                >
                  
                  <User className="w-5 h-5 text-slate-700" />
                </button>
                 <div className="bg-white w-20 h-2  hidden md:block top-2 mb-4">
                    <div className=" px-4 py-1 flex item-center justify-center hover:shadow-md hover:text-green-400"onClick={logout}>Logout</div>
                </div>
                </>
              ) : (
                <button
                  onClick={() => setShowUserLogin(true)}
                  className="p-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 flex items-center space-x-1"
                >
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:inline">Login</span>
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-slate-700"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col space-y-2 text-center">
                <SearchTerm /> {/* Mobile search visible here */}
                <NavLink to="/" className={mobileShowActive} onClick={()=>setIsMobileMenuOpen(false)}>
                  Home
                </NavLink>
                <NavLink to="products" className={mobileShowActive} onClick={()=>setIsMobileMenuOpen(false)}>
                  Products
                </NavLink>
                <NavLink to="about" className={mobileShowActive} onClick={()=>setIsMobileMenuOpen(false)}>
                  About
                </NavLink>
                <NavLink to="contact" className={mobileShowActive} onClick={()=>setIsMobileMenuOpen(false)}>
                  Contact
                </NavLink>
                {user && (<NavLink className="text-slate-700 hover:bg-emerald-100 rounded-md px-3 py-2 transition" onClick={()=>{
                  logout();
                  setIsMobileMenuOpen(false)

                }}>
                  Logout
                </NavLink>)}
                
                
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-2xl font-bold text-slate-800">Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500 text-lg">Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center space-x-4 bg-slate-50 p-4 rounded-lg"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-800">
                          {item.name}
                        </h3>
                        <p className="text-emerald-600 font-medium">
                          {new Intl.NumberFormat("en-NG", {
                            style: "currency",
                            currency: "NGN",
                          }).format(item.price)}
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 border rounded hover:bg-slate-100"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-medium w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 border rounded hover:bg-slate-100"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t p-6 bg-slate-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-slate-800">
                    Total:
                  </span>
                  <span className="text-2xl font-bold text-emerald-600">
                    {new Intl.NumberFormat("en-NG", {
                      style: "currency",
                      currency: "NGN",
                    }).format(cartTotal)}
                  </span>
                </div>
                <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
