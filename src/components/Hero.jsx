const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-primary to-blue-900 text-white text-center py-20 md:py-32 px-6 overflow-hidden">
      {/* Container for content to ensure it stays above any background decorations */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <span className="inline-block px-4 py-1 mb-4 text-sm font-medium tracking-widest uppercase bg-white/10 rounded-full backdrop-blur-sm">
          Innovation & Strategy
        </span>
        
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Bridging Tech Complexity <br className="hidden md:block" /> 
          <span className="text-blue-300">with Business Outcomes</span>
        </h1>

        <p className="mb-10 text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
          We design, deploy, and support intelligent IT solutions tailored to 
          accelerate your digital transformation.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-white text-primary hover:bg-blue-50 transition-colors px-8 py-4 rounded-full font-bold shadow-lg transform hover:-translate-y-1">
            Schedule a Consultation
          </button>
          <button className="border border-white/30 hover:bg-white/10 transition-colors px-8 py-4 rounded-full font-semibold">
            View Our Services
          </button>
        </div>
      </div>

      {/* Optional: Subtle background decorative element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Hero;