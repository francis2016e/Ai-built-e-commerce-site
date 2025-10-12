import React from 'react'
import { useState } from 'react';
import { ShoppingCart, Plus, Minus, X, Menu, ChefHat, LogIn,LogOut } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { cart, cartItemCount, cartTotal, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, isMobileMenuOpen, setIsMobileMenuOpen, user, login, showUserLogin, setShowUserLogin} = useAppContext();
const navigate = useNavigate();

  const [username, setUsername] = useState(true);

  const handleLogin = () => {
    if (username.trim()) {
      login(username);
      setUsername('');
    } else {
      alert("Please enter a name!");
    }
  };

   const logout = async()=>{
        setUser(null);
        navigate('/')
    }

    const showUserIsLoggedIn = () => {
    }

  const showActive = ({isActive}) =>{
    return isActive ? 'text-emerald-600 font-semibold  border-b-2' : 'text-slate-700 hover:text-emerald-600 transition-colors font-medium'
  }

  const mobileShowActive = ({isActive}) =>{
   return isActive ? 'bg-green-400 transition-colors w-20 py-2 px-3 rounded-md text-white': 'hover:bg-green-100 transition-colors w-20 py-2 px-3 rounded-md '
  }
  return (
  <>
  {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <ChefHat className="w-8 h-8 text-emerald-600" />
              <span className="text-2xl font-bold text-slate-800">FreshMarket</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <NavLink to="/" className={showActive}>Home</NavLink>
              <NavLink to="products" className={showActive}>Products</NavLink>
              <NavLink to="about" className={showActive}>About</NavLink>
              <NavLink to="contact" className={showActive}>Contact</NavLink>
            </div>

            {/* Cart Button */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative p-2 text-slate-700 hover:text-emerald-600 transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>
              {/* User Section */}
              {user ? (
                <div className="flex items-center space-x-3">
                  <span className="text-slate-700 font-medium">
                    Hello, {user.name}
                  </span>
                  <button
                    onClick={logout}
                    className="p-2 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center space-x-1"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Enter name"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="border border-slate-300 px-2 py-1 rounded-md text-sm"
                  />
                  <button
                    // onClick={handleLogin}
                    onClick={()=>setShowUserLogin(true)}
                   
                    className="p-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 flex items-center space-x-1"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Login</span>
                  </button>
                </div>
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
              <div className="flex flex-col space-y-3">
                <NavLink to="/" className={ mobileShowActive}>Home</NavLink>
                <NavLink to="products" className={ mobileShowActive}>Products</NavLink>
                <NavLink to="about" className={mobileShowActive}>About</NavLink>
                <NavLink to="contact" className={ mobileShowActive}>Contact</NavLink>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsCartOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-2xl font-bold text-slate-800">Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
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
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 bg-slate-50 p-4 rounded-lg">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-800">{item.name}</h3>
                        <p className="text-emerald-600 font-medium">${item.price.toFixed(2)}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 bg-white border border-slate-300 rounded hover:bg-slate-100 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-medium w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 bg-white border border-slate-300 rounded hover:bg-slate-100 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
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
                  <span className="text-lg font-semibold text-slate-800">Total:</span>
                  <span className="text-2xl font-bold text-emerald-600">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
  </>
         
  )
}

export default Navbar