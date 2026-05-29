import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ShieldCheck, Globe, Zap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Clients = () => {
  const featuredClients = [
    {
      name: "ANU Educational Institutions",
      category: "Education Sector",
      description: "Implementing comprehensive School ERP solutions and digital student management systems.",
      metric: "50,000+ Students",
      logo: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=2071",
      link: "/projects/anu"
    },
    {
      name: "SK Marketings",
      category: "E-commerce & Retail",
      description: "Full-scale digital marketing strategy and custom web architecture for high-volume sales.",
      metric: "200% Growth",
      logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070",
      link: "/projects/sk-marketings"
    },
    {
      name: "Global Tech Solutions",
      category: "IT Infrastructure",
      description: "ServiceNow integration and enterprise workflow automation for global operations.",
      metric: "99.9% Uptime",
      logo: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070",
      link: "#"
    }
  ];

  const stats = [
    { icon: <Users className="text-blue-500" />, label: "Global Clients", value: "150+" },
    { icon: <ShieldCheck className="text-blue-500" />, label: "Retention Rate", value: "96%" },
    { icon: <Zap className="text-blue-500" />, label: "Projects Delivered", value: "400+" },
    { icon: <Globe className="text-blue-500" />, label: "Countries Served", value: "12" },
  ];

  return (
    <main className="bg-white min-h-screen pt-20">
      {/* --- HERO SECTION --- */}
      <section className="bg-slate-900 py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-blue-500 font-black uppercase text-[10px] tracking-[0.4em]">Our Network</span>
            <h1 className="text-5xl lg:text-7xl font-black text-white uppercase tracking-tighter">
              Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Industry Leaders</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              We partner with forward-thinking organizations to build the digital architecture of tomorrow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- STATS BAR --- */}
      <section className="py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="flex justify-center">{stat.icon}</div>
                <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                <p className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURED CLIENTS (Bento Grid) --- */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Strategic Partnerships</h2>
              <div className="h-1 w-20 bg-blue-600"></div>
            </div>
            <p className="text-slate-500 max-w-md italic">
              "Excellence is not an act, but a habit. These organizations reflect our commitment to digital perfection."
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {featuredClients.map((client, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group bg-slate-50 rounded-[2rem] overflow-hidden border border-slate-100 flex flex-col h-full"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={client.logo} alt={client.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-black uppercase text-blue-600">
                    {client.category}
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{client.name}</h3>
                    <div className="text-blue-600 font-black text-sm">{client.metric}</div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed flex-grow">
                    {client.description}
                  </p>
                  <Link 
                    to={client.link} 
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-900 group-hover:text-blue-600 transition-colors"
                  >
                    View Case Study <ExternalLink size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TESTIMONIAL QUOTE --- */}
      <section className="bg-blue-600 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-200 text-6xl font-serif">“</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-white leading-tight mb-8">
              GMMC didn't just deliver a website; they delivered a digital ecosystem that scaled our operations overnight.
            </h2>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-blue-400 mb-4 overflow-hidden border-2 border-white">
                 <img src="https://i.pravatar.cc/150?u=anu" alt="Client" />
              </div>
              <p className="text-white font-black uppercase tracking-widest text-xs">Director of Operations</p>
              <p className="text-blue-200 text-[10px] uppercase">ANU Educational Institutions</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tighter">
            Join the <span className="text-blue-600">Elite</span> Network
          </h2>
          <p className="text-slate-500 text-lg">
            Ready to transform your business with Genius Minds Making Code? 
            Let's build your future together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <button className="bg-slate-900 text-white px-10 py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-blue-200">
                Become a Client
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Clients;