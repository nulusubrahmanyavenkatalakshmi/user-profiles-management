import React from 'react';
import { Link } from 'react-router-dom';
import { FaBell, FaUserCircle } from 'react-icons/fa';

function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          <div className="border-2 border-black px-3 py-1">LOGO</div>
        </Link>
        <div className="flex items-center space-x-6">
          <button className="text-gray-600 hover:text-gray-800">
            <FaBell size={20} />
          </button>
          <button className="text-purple-600 hover:text-purple-800">
            <FaUserCircle size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
