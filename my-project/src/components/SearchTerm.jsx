import React from 'react'
import { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom';


const SearchTerm = () => {
  
  const { searchTerm, setSearchTerm } = useAppContext();
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() !== "") {
      navigate("/products"); // go to products page during typing
    }
  };

  return (
    <input
      type="text"
      value={searchTerm}
      onChange={handleSearchChange}
      placeholder="Search products..."
      className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-48 md:w-64"
    />
  );
};


export default SearchTerm