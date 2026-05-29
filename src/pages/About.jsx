import React from "react";
import { motion } from "framer-motion";
// Removed unused image imports
import { 
  CheckCircle2, Globe2, ShieldCheck, Zap, 
  Target, Rocket, Quote, ArrowRight, Users 
} from "lucide-react";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const About = () => {
  return (
    <div className="relative min-h-screen text-white pb-20 overflow-hidden font-sans bg-[#020617]">
      
      {/* --- PREMIUM BACKGROUND LAYER --- */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#0ea5e915,transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] [background-size:50px_50px]" />
        <div className="absolute top-[20%] -left-[10%] w-96 h-96 bg-sky-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] -right-[10%] w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      {/* --- 1. HERO SECTION (Cleaned of Images) --- */}
      <section className="relative py-20 md:py-40 px-6 z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1 text-[10px] font-black tracking-[0.3em] uppercase bg-sky-500/20 text-sky-400 rounded-full border border-sky-500/30 backdrop-blur-md">
              Architecting Digital Excellence
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight uppercase">
              Digital <span className="text-sky-500">Transformation</span> <br />
              <span className="text-white/40">Consultancy</span>
            </h1>
            <p className="text-slate-300 mx-auto max-w-2xl text-lg md:text-xl font-medium leading-relaxed">
              Genius Minds Making Code helps businesses turn complex technology into real results. 
              We modernize IT systems with a focus on innovation, quality, and reliability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- 2. VISION & MISSION --- */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          {[
            { 
              title: "Our Mission", 
              desc: "To empower organizations with scalable, secure, and innovative digital architectures that drive measurable growth.", 
              icon: <Target className="text-sky-400" size={32} />
            },
            { 
              title: "Our Vision", 
              desc: "To be the global benchmark for technical excellence, where 'Genius Minds' redefine the boundaries of what code can achieve.", 
              icon: <Rocket className="text-blue-400" size={32} />
            }
          ].map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-xl hover:border-sky-500/30 transition-colors group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform">{card.icon}</div>
              <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- 3. LEADERSHIP MESSAGES --- */}
      <section className="py-24 px-6 z-10 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black uppercase">Leadership <span className="text-sky-500">Insights</span></h2>
            <p className="text-slate-500 uppercase tracking-widest text-sm font-bold">The minds behind the code</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { role: "CEO & Founder", msg: "Innovation isn't just about the latest stack; it's about solving human problems with elegant logic." },
              { role: "Managing Director", msg: "Our commitment to global standards ensures that every GMMC deployment is built to last." }
            ].map((leader, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="p-8 bg-white/[0.03] border border-white/10 rounded-[3rem] flex flex-col md:flex-row gap-8 items-center"
              >
                <div className="w-24 h-24 rounded-3xl bg-slate-800 border-2 border-sky-500/30 flex items-center justify-center shrink-0">
                  <Users className="text-slate-600" size={32} />
                </div>
                <div className="space-y-4 text-center md:text-left">
                  <Quote className="text-sky-500/40" size={24} />
                  <p className="italic text-slate-300">"{leader.msg}"</p>
                  <p className="text-sky-500 font-bold text-sm uppercase tracking-widest">{leader.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. GLOBAL STATS --- */}
      <section className="px-6 py-10 max-w-7xl mx-auto z-10 relative">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center bg-white/[0.02] border border-white/10 p-8 md:p-16 rounded-[4rem] backdrop-blur-2xl"
        >
          <div className="space-y-8">
            <h2 className="text-3xl font-black tracking-tight uppercase">
              23+ Years of <span className="text-sky-500">Global Expertise</span>
            </h2>
            <div className="space-y-4">
              {[
                { label: "India", detail: "10+ Years (40+ Implementations)" },
                { label: "Middle East", detail: "8 Years (Govt, Telecom, Banking)" },
                { label: "Global", detail: "3+ Years (UK/USA/AUS)" }
              ].map((item, i) => (
                <motion.div key={i} variants={itemVariants} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                  <Globe2 className="text-sky-500" size={24} />
                  <div>
                    <p className="text-white font-black uppercase text-xs tracking-wider">{item.label}</p>
                    <p className="text-slate-400 text-sm">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[{ label: "Exp Years", val: "23+" }, { label: "Deliveries", val: "50+" }, { label: "ServiceNow", val: "Expert" }, { label: "Support", val: "24/7" }].map((stat, i) => (
              <motion.div key={i} variants={itemVariants} whileHover={{ y: -10 }} className="p-8 bg-white/5 backdrop-blur-md rounded-[2.5rem] text-center border-b-4 border-sky-500">
                <h3 className="text-3xl font-black text-white mb-1">{stat.val}</h3>
                <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* --- 5. TECHNICAL CAPABILITIES --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black tracking-tight uppercase">Technical <span className="text-sky-500">Capabilities</span></h2>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            "ServiceNow Platform", "ITSM Tools", "Monitoring", "Asset Management", 
            "CMDB & Discovery", "Automation", "ITSM Process Design", "Documentation"
          ].map((skill, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 flex items-center gap-4 hover:bg-sky-500/10 transition-all group"
            >
              <CheckCircle2 className="text-sky-500" size={20} />
              <span className="text-sm font-bold text-slate-200">{skill}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* --- 6. WHY CHOOSE US --- */}
      <section className="py-24 px-6 z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black uppercase">Why Choose <span className="text-sky-500">GMMC</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Scalability", desc: "Solutions designed to grow alongside your global business footprint." },
              { title: "Security", desc: "Enterprise-grade protection aligned with global ISO standards." },
              { title: "Innovation", desc: "Utilizing hyper-automation to keep you ahead of the market." }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center hover:bg-sky-500/5 transition-colors"
              >
                <h4 className="text-xl font-bold mb-4 text-sky-400 uppercase tracking-tighter">{feature.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 7. CALL TO ACTION (Cleaned of Image) --- */}
      <section className="py-24 px-6 z-10 relative">
        <div className="max-w-4xl mx-auto bg-white/[0.03] border border-white/10 rounded-[4rem] p-12 md:p-20 text-center space-y-8 overflow-hidden relative">
           {/* Ambient background effect inside the CTA box */}
           <div className="absolute -top-24 -right-24 w-64 h-64 bg-sky-500/20 blur-[100px] rounded-full" />
           
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-5xl font-black uppercase leading-tight">Empowering <br /><span className="text-sky-500">Your Team</span></h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">We help your team learn, certify, and grow through expert coaching and full-stack implementation.</p>
            
            <div className="flex flex-wrap justify-center gap-8 pt-4">
               <div className="flex gap-3 items-center"><Zap className="text-sky-500" size={20} /><p className="text-slate-200 font-bold uppercase text-xs tracking-widest">End-to-End Partnership</p></div>
               <div className="flex gap-3 items-center"><ShieldCheck className="text-sky-500" size={20} /><p className="text-slate-200 font-bold uppercase text-xs tracking-widest">ISO Standards Aligned</p></div>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-10 py-5 bg-sky-500 text-white font-black rounded-full uppercase tracking-tighter flex items-center gap-3 mx-auto shadow-xl shadow-sky-500/20 active:bg-sky-600 transition-colors"
            >
              Let's Build Together <ArrowRight size={20} />
            </motion.button>
          </div>
        </div>
      </section>
      
      {/* Footer Branding */}
      <footer className="pt-20 pb-10 text-center border-t border-white/5 opacity-50 relative z-10">
        <p className="text-[10px] uppercase font-black tracking-[0.5em]">GMMC • Genius Minds Making Code • 2026</p>
      </footer>
    </div>
  );
};

export default About;