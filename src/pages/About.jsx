const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Section */}
      <section className="bg-primary py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About GeniusMinds Tech</h1>
        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Empowering businesses through innovative IT solutions and digital excellence.
        </p>
      </section>

      {/* Content Section */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              At GeniusMinds Tech, our mission is to bridge the gap between complex 
              technology and real-world business outcomes. We believe that technology 
              should be an enabler, not a hurdle.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether it's custom software development, cloud infrastructure, or 
              digital strategy, we are dedicated to providing scalable and 
              efficient services that drive growth.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-white shadow-md rounded-xl text-center border-t-4 border-primary">
              <h3 className="text-2xl font-bold text-primary">50+</h3>
              <p className="text-sm text-gray-500 uppercase tracking-wide">Projects Done</p>
            </div>
            <div className="p-6 bg-white shadow-md rounded-xl text-center border-t-4 border-blue-400">
              <h3 className="text-2xl font-bold text-primary">24/7</h3>
              <p className="text-sm text-gray-500 uppercase tracking-wide">Support</p>
            </div>
            <div className="p-6 bg-white shadow-md rounded-xl text-center border-t-4 border-blue-400">
              <h3 className="text-2xl font-bold text-primary">10+</h3>
              <p className="text-sm text-gray-500 uppercase tracking-wide">Experts</p>
            </div>
            <div className="p-6 bg-white shadow-md rounded-xl text-center border-t-4 border-primary">
              <h3 className="text-2xl font-bold text-primary">100%</h3>
              <p className="text-sm text-gray-500 uppercase tracking-wide">Quality</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-800">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow">
              <div className="text-primary text-4xl mb-4">💡</div>
              <h3 className="text-xl font-bold mb-2">Innovation</h3>
              <p className="text-gray-600">We constantly push boundaries to find smarter ways to solve problems.</p>
            </div>
            <div className="p-8 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow">
              <div className="text-primary text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-2">Integrity</h3>
              <p className="text-gray-600">Building trust through transparent and honest partnerships is our priority.</p>
            </div>
            <div className="p-8 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow">
              <div className="text-primary text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-2">Excellence</h3>
              <p className="text-gray-600">We don't just deliver; we ensure our solutions are of the highest standard.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;