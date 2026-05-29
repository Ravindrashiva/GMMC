import { Link } from "react-router-dom";
import { Mail, Phone, MessageCircle } from "lucide-react";
import logo from "../assets/gmmc-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative text-white mt-32">

      {/* 🔵 CURVED BACKGROUND (ATTACHED) */}
      <div className="absolute inset-0 -z-10">
        <svg
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0,200 C400,100 1000,300 1440,180 L1440,300 L0,300 Z"
            fill="#020617"
          />
        </svg>

        {/* Glow Effects */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-transparent to-blue-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 mb-16">

          {/* 🔹 BRAND */}
          <div className="space-y-6">
            <img src={logo} alt="GMMC Logo" className="w-44" />

            <h3 className="text-xl font-extrabold tracking-tight">
              Genius Minds Making Code
            </h3>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Building smart, scalable digital solutions with modern engineering,
              UI/UX excellence, and future-ready technology.
            </p>

            <div className="w-24 h-[3px] bg-gradient-to-r from-blue-500 to-blue-300 rounded-full" />
          </div>

          {/* 🔹 NAVIGATION */}
          <div className="space-y-6">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.35em] text-blue-400">
              Navigation
            </h4>

            <ul className="space-y-3 text-slate-300 font-medium">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition">About</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Services</Link></li>
              <li><Link to="/clients" className="hover:text-white transition">Clients</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition">Gallery</Link></li>
            </ul>
          </div>

          {/* 🔹 CONTACT */}
          <div className="space-y-6">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.35em] text-blue-400">
              Contact
            </h4>

            <div className="space-y-4 text-slate-300 text-sm">

              <a href="mailto:contact@gmmc.tech" className="flex items-center gap-3 hover:text-white transition">
                <Mail size={16} className="text-blue-400" />
                contact@gmmc.tech
              </a>

              <a href="tel:+919225511157" className="flex items-center gap-3 hover:text-white transition">
                <Phone size={16} className="text-blue-400" />
                +91 92255 11157
              </a>

              <a href="#" className="flex items-center gap-3 hover:text-white transition">
                <MessageCircle size={16} className="text-green-400" />
                WhatsApp Support
              </a>

            </div>

            <Link
              to="/contact"
              className="inline-block mt-4 px-7 py-3 bg-blue-600 rounded-full text-xs font-extrabold uppercase tracking-widest hover:bg-blue-500 hover:scale-105 transition-all shadow-lg shadow-blue-600/20"
            >
              Let’s Talk
            </Link>
          </div>

        </div>

        {/* 🔻 BOTTOM */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-500 text-xs tracking-widest font-semibold">
            © {currentYear} GENIUS MINDS MAKING CODE
          </p>

          <div className="flex gap-6 text-xs font-medium">
            <span className="hover:text-blue-400 cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-blue-400 cursor-pointer transition">Terms</span>
          </div>

        </div>

      </div>

      {/* Bottom glow */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-40" />

    </footer>
  );
};

export default Footer;