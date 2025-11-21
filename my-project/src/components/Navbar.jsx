// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { CiLocationOn } from 'react-icons/ci'; // For location icon
import { HiOutlineSquares2X2 } from 'react-icons/hi2'; // For the grid icon
import { MdOutlineKeyboardVoice } from 'react-icons/md'; // For voice search icon

// You'll need to install react-icons: npm install react-icons
// Also, consider getting the TradeIndia logo image or using a placeholder

function Navbar() {
  return (
    <nav className="bg-white shadow-md p-3 flex items-center justify-between font-sans">
      {/* Left Section: Logo */}
      <div className="flex items-center space-x-4">
        <Link to="/" className="flex items-center">
          {/* Replace with actual TradeIndia logo */}
          <img src="https://img.tradeindia.com/new_website1/design2024/icons/ti-logo-new.png" alt="TradeIndia Logo" className="h-10 mr-2" />
          {/* If you don't have the image, use text: */}
          {/* <span className="text-red-600 text-2xl font-bold">tradeindia.</span> */}
        </Link>
      </div>

      {/* Middle Section: Search Bar & Location */}
      <div className="flex items-center space-x-2 flex-grow mx-8">
        {/* Location Dropdown */}
        <div className="flex items-center border border-gray-300 rounded-l-md p-2 text-gray-700 bg-gray-50 cursor-pointer hover:bg-gray-100">
          <CiLocationOn className="text-xl mr-1" />
          <span className="text-sm">All Cities</span>
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>

        {/* Search Input */}
        <div className="relative flex-grow flex items-center">
          <input
            type="text"
            placeholder="Best B2B Portal, Marketplace in India - Search Pr"
            className="flex-grow border-t border-b border-gray-300 p-2 text-sm focus:outline-none focus:border-blue-500"
          />
          <MdOutlineKeyboardVoice className="absolute right-20 text-gray-500 text-xl cursor-pointer hover:text-gray-700" /> {/* Voice Icon */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-r-md flex items-center justify-center w-14">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Right Section: Registered Users, Login, Sign Up, Grid Icon */}
      <div className="flex items-center space-x-4">
        <div className="flex flex-col text-sm text-gray-600 items-center justify-center p-1 px-3 bg-blue-100 bg-opacity-50 rounded">
          <span className="text-xs">Registered Users</span>
          <span className="font-semibold text-blue-800">1,14,73,761</span>
        </div>
        <Link to="/login" className="text-gray-700 hover:text-blue-600 text-sm font-semibold">
          Login
        </Link>
        <Link
          to="/signup"
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-semibold"
        >
          Sign Up
        </Link>
        <button className="text-gray-700 hover:text-blue-600">
          <HiOutlineSquares2X2 className="text-2xl" />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;