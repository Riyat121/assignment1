// Navbar.jsx
import React, { useState } from "react";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-800">BrandName</h1>
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 transition">Home</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition">About</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition">Services</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition">Contact</a>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Home</a>
              <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">About</a>
              <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Services</a>
              <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Contact</a>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}

export default Navbar;
