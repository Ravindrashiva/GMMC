import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Helper class for active links
  const navLinkClass = ({ isActive }) =>
    `transition-colors hover:text-blue-300 ${
      isActive ? "text-blue-300 font-semibold" : "text-white"
    }`;

  return (
    <nav className="bg-primary text-white px-8 py-4 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-black tracking-tighter">
          GENIUS<span className="text-blue-400">MINDS</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>
          <NavLink to="/services" clcassName={navLinkClass}>Services</NavLink>
          
          <Link 
            to="/contact" 
            className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition-all text-sm font-bold"
          >
            GET STARTED
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-4 pb-4 space-y-4 flex flex-col border-t border-blue-800 pt-4">
          <NavLink to="/" onClick={() => setIsOpen(false)} className={navLinkClass}>Home</NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)} className={navLinkClass}>About</NavLink>
          <NavLink to="/services" onClick={() => setIsOpen(false)} className={navLinkClass}>Services</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)} className={navLinkClass}>Contact</NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;  