import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react"; // Added ChevronDown
import logo from "../assets/gmmc-logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false); // Track dropdown

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { 
      name: "Services", 
      path: "/services",
      dropdown: [
        { name: "Web Development", path: "/services/web" },
        { name: "Mobile Apps", path: "/services/mobile" },
        { name: "Cloud Solutions", path: "/services/cloud" },
        { name: "Enterprise ERP", path: "/services/erp" },
      ]
    },
    { name: "Clients", path: "/clients" },
    { name: "Gallery", path: "/gallery" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 md:px-12 bg-white ${
      scrolled ? "py-3 border-b border-slate-100 shadow-sm" : "py-6"
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* --- BRANDING --- */}
        <Link to="/" className="flex items-center gap-4 group">
          <div className="relative">
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }} 
              transition={{ duration: 2.5, repeat: Infinity }} 
              className="absolute inset-0 bg-sky-400 rounded-xl blur-lg" 
            />
            <motion.div 
              animate={{ opacity: [1, 0.8, 1] }} 
              transition={{ duration: 2.5, repeat: Infinity }} 
              className="relative p-2 bg-slate-950 rounded-xl shadow-lg border border-white/10 group-hover:scale-105 transition-transform"
            >
              <img src={logo} alt="GMMC Logo" className="h-8 md:h-10 w-auto object-contain brightness-110" />
            </motion.div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-black tracking-tighter leading-[0.8] text-slate-900 uppercase">
              GENIUS <span className="text-sky-600">MINDS</span>
            </h1>
            <p className="text-[10px] md:text-[11px] font-bold tracking-[0.15em] text-slate-500 uppercase mt-1">
              Making Code
            </p>
          </div>
        </Link>

        {/* --- DESKTOP NAVIGATION --- */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative"
              onMouseEnter={() => link.dropdown && setIsServicesOpen(true)}
              onMouseLeave={() => link.dropdown && setIsServicesOpen(false)}
            >
              <NavLink to={link.path} className="relative group py-2 flex items-center gap-1">
                {({ isActive }) => (
                  <div className="relative flex flex-col items-center">
                    <motion.span
                      animate={{ color: isActive ? "#0284c7" : "#0f172a" }}
                      className="text-[16px] font-bold transition-colors duration-500 relative z-10 flex items-center gap-1"
                    >
                      {link.name}
                      {link.dropdown && <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />}
                    </motion.span>

                    <motion.div 
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-orange-400 to-sky-600 origin-left rounded-full"
                    />
                  </div>
                )}
              </NavLink>

              {/* DROPDOWN MENU */}
              {link.dropdown && (
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="absolute top-full left-0 w-64 bg-white shadow-2xl rounded-2xl border border-slate-100 p-4 mt-2 overflow-hidden"
                    >
                      {link.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-sky-600 font-bold transition-all group/item"
                        >
                          <span className="text-sm uppercase tracking-wider">{subItem.name}</span>
                          <ChevronRight size={14} className="opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
          
          <Link 
            to="/contact" 
            className="ml-4 bg-slate-900 text-white px-8 py-3 rounded-full text-[14px] font-bold hover:bg-sky-600 transition-all active:scale-95 shadow-lg shadow-sky-100"
          >
            Contact Us
          </Link>
        </div>

        {/* --- MOBILE TOGGLE --- */}
        <button className="md:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;