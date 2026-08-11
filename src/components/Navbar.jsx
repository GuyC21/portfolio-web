import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Helper for clicking "Home" when already on the homepage
  const handleHomeClick = () => {
    setIsOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isHomePage = location.pathname === '/';

  return (
    <nav className="fixed w-full z-50 glass-panel border-b-0 rounded-none bg-surface/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" onClick={handleHomeClick} className="text-2xl font-bold text-gradient">Guy Cohen</Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" onClick={handleHomeClick} className={`transition-colors px-3 py-2 rounded-md text-sm font-medium ${isHomePage ? 'text-white' : 'text-gray-300 hover:text-neon-blue'}`}>
                Home
              </Link>
              <Link to="/#projects" className="text-gray-300 hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">Projects</Link>
              <Link to="/#tech" className="text-gray-300 hover:text-neon-blue transition-colors px-3 py-2 rounded-md text-sm font-medium">Tech Stack</Link>
              <Link to="/about" className={`transition-colors px-3 py-2 rounded-md text-sm font-medium ${!isHomePage ? 'text-neon-blue' : 'text-gray-300 hover:text-neon-blue'}`}>
                About
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-300 hover:text-white focus:outline-none focus:text-white"
            >
              {isOpen ? <FiX className="h-6 w-6 glow-icon text-neon-blue" /> : <FiMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel rounded-none border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={handleHomeClick} className={`block px-3 py-2 rounded-md text-base font-medium ${isHomePage ? 'text-white' : 'text-gray-300 hover:text-neon-blue'}`}>
              Home
            </Link>
            <Link to="/#projects" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-neon-blue block px-3 py-2 rounded-md text-base font-medium">Projects</Link>
            <Link to="/#tech" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-neon-blue block px-3 py-2 rounded-md text-base font-medium">Tech Stack</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-md text-base font-medium ${!isHomePage ? 'text-neon-blue' : 'text-gray-300 hover:text-neon-blue'}`}>
              About
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
