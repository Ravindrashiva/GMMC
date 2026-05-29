import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import ServicesPage from "./pages/ServicesPage";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery"; 
import ServiceDetail from "./pages/ServiceDetail"; 
import Clients from "./pages/Clients"; 

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      
      {/* 
          1. Removed 'bg-[#020617]' (Dark Blue)
          2. Note: 'text-white' is kept so your text is visible 
          if your global CSS background is dark.
      */}
      <div className="relative min-h-screen flex flex-col text-white selection:bg-sky-400/30 font-sans">
        
        {/* --- ALL BLUE GRADIENTS AND BACKGROUND DIVS REMOVED --- */}
        
        <Navbar /> 
        
        <main className="flex-grow pt-24 pb-12 relative z-10"> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            
            {/* Redirect unknown routes to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;