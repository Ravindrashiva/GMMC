import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "../components/Hero";
import {
  ChevronRight, Cloud, Code, School,
  Headset, Smartphone, Share2, ArrowRight,
  MapPin, Globe, Award, ShieldCheck, Zap, PhoneCall, Mic
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  // 🔹 UPDATED: Matching your exact filenames from the public folder
  const galleryImages = [
    "/gallery1.jpg.jpeg",
    "/gallery2.jpg.jpeg",
    "/gallery3.jpg.jpeg"
  ];

  const serviceData = [
    {
      id: "servicenow",
      name: "ServiceNow Architecture",
      icon: <Cloud size={20} />,
      content: "Automating the heart of your enterprise.",
      extra: "Certified consultants specializing in ITSM, ITOM, and custom HRSD workflows. We turn complex manual processes into seamless, automated experiences that reduce operational costs by up to 40%."
    },
    {
      id: "web-dev",
      name: "Modern Full-Stack",
      icon: <Code size={20} />,
      content: "High-performance SaaS & Web Apps.",
      extra: "Leveraging React, Next.js, and Node.js to build lightning-fast, SEO-optimized digital products. From fintech platforms to custom dashboards, we focus on scalability and security."
    },
    {
      id: "school-erp",
      name: "Edu-Tech Suite",
      icon: <School size={20} />,
      content: "The future of academic management.",
      extra: "Our 'Smart-Campus' ERP manages everything from biometric attendance and automated fee collection to real-time student performance analytics and parent-teacher communication portals."
    },
    {
      id: "bpo",
      name: "Strategic BPO",
      icon: <Headset size={20} />,
      content: "Global 24/7 Operational Excellence.",
      extra: "Beyond call centers—we provide specialized data processing, technical support, and back-office automation that allows your core team to focus on growth while we handle the rest."
    },
    {
      id: "apps",
      name: "Mobile Ecosystems",
      icon: <Smartphone size={20} />,
      content: "iOS & Android Native Experiences.",
      extra: "We build immersive mobile experiences using Flutter and React Native. Our apps focus on high retention rates, intuitive UI/UX, and deep integration with cloud services."
    },
    {
      id: "marketing",
      name: "Growth Engineering",
      icon: <Share2 size={20} />,
      content: "Data-driven digital dominance.",
      extra: "We don't just run ads; we engineer growth. Using predictive analytics, A/B testing, and advanced SEO, we ensure your brand captures and converts high-intent traffic."
    }
  ];

  const branches = [
    { city: "Madanapalle", region: "Andhra Pradesh, India", desc: "Core Engineering & Development Center" },
    { city: "Dubai", region: "United Arab Emirates", desc: "Global Operations & Strategy Hub" },
    { city: "Tirupati", region: "Andhra Pradesh, India", desc: "Innovations & Research Lab" },
    { city: "Kadapa", region: "Andhra Pradesh, India", desc: "Specialized BPO & Support Wing" }
  ];

  const [activeService, setActiveService] = useState(serviceData[0]);
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let requestAnimationFrameId;
    let pos = 0;

    const scroll = () => {
      pos += 0.8; 
      if (pos >= el.scrollWidth / 2) {
        pos = 0;
      }
      el.scrollLeft = pos;
      requestAnimationFrameId = requestAnimationFrame(scroll);
    };

    requestAnimationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(requestAnimationFrameId);
  }, []);

  return (
    <main className="bg-[#f8fafc] text-slate-900 overflow-x-hidden">
      <Hero />

      {/* ABOUT SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{opacity:0, x:-30}} whileInView={{opacity:1, x:0}} viewport={{once:true}}>
            <h2 className="text-5xl md:text-6xl font-black leading-tight tracking-tighter text-slate-900">
              We Don't Just Write Code. <br/> 
              <span className="text-blue-600">We Architect Success.</span>
            </h2>
            <p className="text-lg text-slate-600 mt-6 leading-relaxed">
              At **Genius Minds Making Code (GMMC)**, we bridge the gap between visionary ideas and technical reality. 
              With a global footprint spanning from India to the Middle East, we empower enterprises with 
              autonomous workflows and user-centric digital products.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-blue-600" />
                <div>
                  <h4 className="font-bold">Enterprise Grade</h4>
                  <p className="text-sm text-slate-500">Security-first development.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="text-blue-600" />
                <div>
                  <h4 className="font-bold">Rapid Scaling</h4>
                  <p className="text-sm text-slate-500">Fast-to-market solutions.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="relative group">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200" 
                className="w-full h-[500px] object-cover" 
                alt="GMMC Command Center" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              className="absolute -bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/20 flex items-center justify-between"
            >
              <div>
                <p className="text-[10px] font-black uppercase text-blue-600 tracking-widest mb-1">Live Operations</p>
                <h4 className="text-xl font-bold text-slate-900">Madanapalle Command Center</h4>
              </div>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/40">
                <Globe size={24} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Our Expertise</h2>
            <div className="h-1 w-20 bg-blue-600 mt-4 rounded-full"></div>
          </div>
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              {serviceData.map((s) => (
                <button
                  key={s.id}
                  onMouseEnter={() => setActiveService(s)}
                  className={`group w-full p-6 rounded-2xl flex justify-between items-center transition-all duration-300 border ${
                    activeService.id === s.id ? "bg-blue-600 border-blue-500 shadow-xl" : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={activeService.id === s.id ? "text-white" : "text-blue-400"}>{s.icon}</span>
                    <span className="text-lg font-bold">{s.name}</span>
                  </div>
                  <ChevronRight className={`transition-transform ${activeService.id === s.id ? "rotate-90" : "group-hover:translate-x-1"}`} />
                </button>
              ))}
            </div>
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="bg-white/5 backdrop-blur-sm p-12 rounded-[2.5rem] border border-white/10 h-full flex flex-col justify-center"
                >
                  <h3 className="text-4xl font-black mb-4">{activeService.name}</h3>
                  <p className="text-2xl text-blue-400 font-medium mb-6">{activeService.content}</p>
                  <p className="text-slate-400 text-lg leading-relaxed italic border-l-4 border-blue-600 pl-6">
                    {activeService.extra}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
           <h2 className="text-4xl font-black tracking-tight text-slate-900">Inside GMMC</h2>
           <p className="text-slate-500 mt-2">Building the future of digital architecture, together.</p>
        </div>
        
        <div 
          ref={scrollRef} 
          className="flex gap-6 overflow-hidden whitespace-nowrap cursor-grab active:cursor-grabbing"
        >
          {[...galleryImages, ...galleryImages].map((img, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10, scale: 1.02 }}
              className="min-w-[400px] h-[300px] flex-shrink-0 overflow-hidden rounded-[2rem] shadow-xl border border-slate-100"
            >
              <img
                src={img}
                className="w-full h-full object-cover"
                alt={`GMMC Gallery ${i}`}
                loading="lazy"
                onError={(e) => { e.target.src = "https://via.placeholder.com/400x300?text=Check+Filename"; }}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* GLOBAL PRESENCE */}
      <section className="py-24 px-6 bg-slate-50 relative overflow-hidden">
        <Globe className="absolute -right-20 top-20 text-blue-600/5" size={400} />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Our Global Presence</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {branches.map((b) => (
              <motion.div whileHover={{ y: -10 }} key={b.city} className="p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100">
                <MapPin size={24} className="text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-black text-slate-900">{b.city}</h3>
                <p className="text-blue-600 text-sm font-bold mb-3">{b.region}</p>
                <p className="text-slate-500 text-sm">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* READY TO SCALE SECTION */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative z-10 bg-slate-900 p-4 rounded-[3rem] border border-white/10 shadow-2xl">
              <div className="relative overflow-hidden rounded-[2.5rem] w-[280px] h-[520px]">
                <img 
                  src="https://images.unsplash.com/photo-1556656793-062ff9878258?auto=format&fit=crop&w=500&q=80" 
                  alt="Modern Smartphone"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-6 backdrop-blur-[2px]">
                   <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-blue-500/40"
                   >
                     <PhoneCall size={32} className="text-white" />
                   </motion.div>
                   <h4 className="text-xl font-bold">GMMC Support</h4>
                   <p className="text-blue-400 text-sm mb-8">Active Connection...</p>
                   
                   <div className="flex gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md">
                        <Mic size={20} />
                      </div>
                      <div className="w-12 h-12 bg-red-500/80 rounded-full flex items-center justify-center backdrop-blur-md">
                        <PhoneCall size={20} className="rotate-[135deg]" />
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="relative z-10 text-center lg:text-left">
            <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">Ready to <span className="text-blue-600 italic font-serif">Scale?</span></h2>
            <p className="text-xl text-slate-400 mb-12 font-light leading-relaxed">
              Experience the power of direct communication. Whether you're a global enterprise or a rising startup, our minds are ready to translate your vision into scalable code.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-6">
              <button
                onClick={() => navigate("/contact")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-full font-black uppercase tracking-widest transition-all shadow-2xl shadow-blue-500/40 flex items-center justify-center gap-3"
              >
                Let's Talk <ArrowRight size={18} />
              </button>
              <a href="mailto:contact@gmmc.tech" className="flex items-center justify-center gap-3 px-12 py-5 border border-white/20 rounded-full font-bold hover:bg-white/10 transition-all">
                  Email Our Experts
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;