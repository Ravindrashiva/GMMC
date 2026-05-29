import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// 1. IMPORTING YOUR ASSETS
import pic1 from "../assets/pic1.png";
import pic2 from "../assets/pic2.png";

const Gallery = () => {
  const [index, setIndex] = useState(null); // Track the current image index

  const galleryItems = [
    { id: 1, title: "Enterprise Solutions", category: "Development", img: pic2, size: "md:col-span-1 md:row-span-1" },
    { id: 2, title: "System Security", category: "Cyber", img: pic1, size: "md:col-span-1 md:row-span-2" },
    { id: 3, title: "Mobile Innovation", category: "UI/UX", img: pic2, size: "md:col-span-1 md:row-span-1" },
  ];

  const handleNext = (e) => {
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  const selectedImg = index !== null ? galleryItems[index] : null;

  return (
    <main className="relative min-h-screen text-white pt-10 pb-20 px-6 overflow-hidden">
      
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto mb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-sky-500 font-black tracking-[0.4em] text-[10px] uppercase mb-4 block">
            GMMC Portfolio
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            Expert <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">Gallery.</span>
          </h1>
        </motion.div>
      </div>

      {/* MASONRY GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
        {galleryItems.map((item, i) => (
          <motion.div
            key={item.id}
            layoutId={`card-${item.id}`}
            onClick={() => setIndex(i)}
            className={`relative group rounded-[2.5rem] overflow-hidden border border-white/10 bg-slate-900 cursor-pointer ${item.size}`}
          >
            <img 
              src={item.img} 
              alt={item.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-sky-400 text-[10px] font-black uppercase tracking-widest">{item.category}</span>
              <h3 className="text-xl font-black">{item.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- EPIC SLIDING LIGHTBOX --- */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] bg-black/95 backdrop-blur-2xl flex items-center justify-center overflow-hidden"
          >
            {/* Close Button */}
            <button 
              onClick={() => setIndex(null)}
              className="absolute top-10 right-10 z-[600] p-4 bg-white/10 rounded-full hover:bg-white/20 transition-all"
            >
              <X size={32} />
            </button>

            {/* Navigation Buttons */}
            <button onClick={handlePrev} className="absolute left-6 z-[600] p-4 bg-white/5 hover:bg-sky-500 rounded-full transition-all group">
              <ChevronLeft size={40} className="group-hover:scale-110" />
            </button>
            <button onClick={handleNext} className="absolute right-6 z-[600] p-4 bg-white/5 hover:bg-sky-500 rounded-full transition-all group">
              <ChevronRight size={40} className="group-hover:scale-110" />
            </button>

            {/* Sliding Image Container */}
            <div className="relative w-full max-w-6xl px-10 flex flex-col items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImg.id}
                  initial={{ x: 300, opacity: 0, scale: 0.9 }}
                  animate={{ x: 0, opacity: 1, scale: 1 }}
                  exit={{ x: -300, opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                  className="w-full"
                >
                  <div className="relative rounded-[3rem] overflow-hidden border border-white/20 shadow-2xl shadow-sky-500/20">
                    <img 
                      src={selectedImg.img} 
                      className="w-full max-h-[70vh] object-cover" 
                      alt="Selected" 
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-12 bg-gradient-to-t from-black via-black/60 to-transparent">
                      <motion.span 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-sky-400 font-black uppercase tracking-widest text-sm"
                      >
                        {selectedImg.category}
                      </motion.span>
                      <motion.h2 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl font-black mt-2"
                      >
                        {selectedImg.title}
                      </motion.h2>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;