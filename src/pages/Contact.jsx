import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We will get back to you soon.");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-transparent min-h-screen text-white">
      {/* 1. Page Header */}
      <section className="relative py-20 px-6 text-center">
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1 mb-4 text-[10px] font-black tracking-[0.3em] uppercase bg-sky-500/20 text-sky-400 rounded-full border border-sky-500/30 backdrop-blur-md">
            Get In Touch
          </span>
          <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter uppercase leading-none">
            Contact <span className="text-sky-500">Us</span>
          </h1>
          <p className="text-white max-w-xl mx-auto font-bold text-lg opacity-90">
            Have a question? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-8">
        
        {/* 2. Contact Info Sidebar */}
        <div className="space-y-6">
          <div className="bg-white/10 p-6 rounded-[2.5rem] border border-white/20 backdrop-blur-xl">
            <h3 className="font-black text-white mb-6 flex items-center gap-3 uppercase tracking-widest text-xs">
              <span className="text-sky-500 text-lg">📍</span> Our Location
            </h3>
            
            <div className="w-full h-48 rounded-2xl overflow-hidden bg-slate-900 mb-6 border border-white/10">
              <iframe
                title="map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15271.848847844075!2d74.5649!3d16.8524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1230000000000%3A0x0!2zMTbCsDUxJzA4LjYiTiA3NMKwMzMnNTMuNiJF!5e0!3m2!1sen!2sin!4v1710000000000"
                allowFullScreen
                loading="lazy"
                className="grayscale-0 opacity-100 transition-all duration-700"
              ></iframe>
            </div>
            
            <p className="text-base text-white font-black leading-tight tracking-tight uppercase">
              Siddhivinayak Landmark, Sangli, MH
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-[2.5rem] border border-white/20 backdrop-blur-xl space-y-8">
            <div>
              <p className="text-[10px] font-black text-sky-400 uppercase tracking-[0.2em] mb-2">Email</p>
              <p className="text-base text-white font-black break-words">contact@geniusmindstech.com</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-sky-400 uppercase tracking-[0.2em] mb-2">Phone</p>
              <p className="text-base text-white font-black">+91 98909 03383</p>
            </div>
          </div>
        </div>

        {/* 3. Contact Form */}
        <div className="lg:col-span-2 bg-white/10 p-8 md:p-12 rounded-[3rem] border border-white/20 backdrop-blur-2xl shadow-2xl">
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className="w-full p-5 bg-slate-950/50 border border-white/30 rounded-2xl text-white font-black placeholder:text-slate-400 focus:border-sky-500 focus:bg-slate-950 outline-none transition-all"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="w-full p-5 bg-slate-950/50 border border-white/30 rounded-2xl text-white font-black placeholder:text-slate-400 focus:border-sky-500 focus:bg-slate-950 outline-none transition-all"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full p-5 bg-slate-950/50 border border-white/30 rounded-2xl text-white font-black placeholder:text-slate-400 focus:border-sky-500 focus:bg-slate-950 outline-none transition-all"
              onChange={handleChange}
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              className="w-full p-5 bg-slate-950/50 border border-white/30 rounded-2xl text-white font-black placeholder:text-slate-400 focus:border-sky-500 focus:bg-slate-950 outline-none transition-all"
              onChange={handleChange}
              required
            ></textarea>
            
            <button 
              type="submit"
              className="bg-sky-300 text-slate-950 font-black uppercase tracking-[0.3em] text-[12px] py-6 rounded-2xl hover:bg-white transition-all  active:scale-[0.96] mt-4"
            >
              Send Message Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;