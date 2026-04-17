import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-dark-green rounded-full mr-2"></div>
                <span className="text-xl font-bold text-dark-green">VenturePlots</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="/" className="text-gray-700 hover:text-dark-green px-3 py-2 text-sm font-medium transition-colors">
                Home
              </a>
              <a href="/projects" className="text-gray-700 hover:text-dark-green px-3 py-2 text-sm font-medium transition-colors">
                Projects
              </a>
              <a href="/about" className="text-gray-700 hover:text-dark-green px-3 py-2 text-sm font-medium transition-colors">
                About
              </a>
              <a href="/contact" className="text-gray-700 hover:text-dark-green px-3 py-2 text-sm font-medium transition-colors">
                Contact
              </a>
              <button className="btn-secondary">
                Book Site Visit
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-dark-green hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-dark-green"
            >
              {isMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <a href="/" className="text-gray-700 hover:text-dark-green block px-3 py-2 text-base font-medium">
              Home
            </a>
            <a href="/projects" className="text-gray-700 hover:text-dark-green block px-3 py-2 text-base font-medium">
              Projects
            </a>
            <a href="/about" className="text-gray-700 hover:text-dark-green block px-3 py-2 text-base font-medium">
              About
            </a>
            <a href="/contact" className="text-gray-700 hover:text-dark-green block px-3 py-2 text-base font-medium">
              Contact
            </a>
            <button className="btn-secondary w-full">
              Book Site Visit
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
