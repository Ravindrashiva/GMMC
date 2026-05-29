import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Quote, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2400&q=100",
    quote: "Engineering isn't about syntax; it's about solving real-world problems with precision.",
    author: "Core Engineering Team"
  },
  {
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2400&q=100",
    quote: "Great communication builds powerful software systems.",
    author: "Collaboration Team"
  },
  {
    image: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=2400&q=100",
    quote: "We connect people, ideas, and technology globally.",
    author: "Global Network"
  },
  {
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2400&q=100",
    quote: "Strong teams create innovative solutions.",
    author: "Leadership Team"
  }
];

const BackgroundMesh = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
    <motion.div 
      animate={{ x: [0, 40, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[-10%] right-[10%] w-[700px] h-[700px] bg-blue-500/10 rounded-full blur-[120px]" 
    />
  </div>
);

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-80px)] w-full flex items-center justify-center pt-20 pb-10 bg-slate-950 text-white overflow-hidden">
      
      <BackgroundMesh />

      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <motion.img 
              src={SLIDES[currentSlide].image}
              alt="Background"
              className="w-full h-full object-cover object-center brightness-[0.6] contrast-110 saturate-110"
              animate={{ scale: 1.05 }}
              transition={{ duration: 8, ease: "easeInOut" }}
            />

            {/* Balanced Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/40 to-transparent" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        {/* Brand Badge */}
        <div className="inline-flex items-center gap-3 px-6 py-2.5 mb-10 bg-white/5 border border-white/10 backdrop-blur-xl rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex h-full w-full bg-blue-500 rounded-full"></span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.5em]">
            Genius Minds Making Code
          </span>
        </div>

        {/* Quote Section */}
        <div className="relative min-h-[200px] flex flex-col items-center justify-center">
          <Quote className="absolute -top-8 left-2 md:left-10 text-blue-500 opacity-20" size={70} />
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-2xl md:text-5xl font-extrabold leading-tight tracking-tight mb-8 italic">
                "{SLIDES[currentSlide].quote}"
              </h2>

              <div className="flex items-center justify-center gap-4">
                <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-blue-500"></div>
                <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-blue-400">
                  {SLIDES[currentSlide].author}
                </p>
                <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-blue-500"></div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link to="/contact" className="group px-10 py-4 bg-blue-600 rounded-full text-white font-black uppercase tracking-widest text-xs hover:bg-blue-500 hover:scale-105 transition-all shadow-xl shadow-blue-600/20 flex items-center gap-2">
            Elevate Your Career <ArrowRight size={16} />
          </Link>

          <button className="px-10 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all">
            Explore Expertise
          </button>
        </div>
      </motion.div>

      {/* Indicators */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {SLIDES.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-1 rounded-full transition-all duration-700 ${
              currentSlide === i ? 'w-10 bg-blue-500' : 'w-4 bg-white/30'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;