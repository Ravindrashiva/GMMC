import Hero from "../components/Hero";
import Services from "../components/Services";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main className="overflow-hidden">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Trusted By / Quick Stats Section */}
      <div className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
            <span className="text-xl font-bold text-gray-400">TRUSTED PARTNER IN TECH</span>
            <div className="flex space-x-12 items-center">
              {/* You can replace these with actual partner logos later */}
              <div className="font-semibold text-gray-500">CLOUD-SYSTEMS</div>
              <div className="font-semibold text-gray-500">DATA-CORE</div>
              <div className="font-semibold text-gray-500">SECURE-NET</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Services Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Solutions Built for the Future
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide specialized technical expertise to help you navigate the 
            digital landscape and achieve measurable business results.
          </p>
        </div>
        <Services />
      </section>

      {/* 4. Why Choose Us (Feature Section) */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="bg-primary/10 rounded-3xl p-8 aspect-square flex items-center justify-center">
               {/* This represents a tech-visual or image */}
               <div className="space-y-4 w-full">
                  <div className="h-4 bg-primary/20 rounded w-3/4"></div>
                  <div className="h-4 bg-primary/20 rounded w-1/2"></div>
                  <div className="h-4 bg-primary/20 rounded w-5/6"></div>
                  <div className="h-32 bg-primary/30 rounded-xl w-full"></div>
               </div>
            </div>
            {/* Decorative floaty card */}
            <div className="absolute -bottom-6 -right-6 bg-white shadow-2xl p-6 rounded-2xl hidden md:block border border-gray-100">
              <p className="text-primary font-bold text-2xl">99.9%</p>
              <p className="text-sm text-gray-500 font-medium">Uptime Guaranteed</p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Why GeniusMinds Tech?
            </h2>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs mt-1">✓</div>
                <div>
                  <h4 className="font-bold text-gray-800">Expert Engineering</h4>
                  <p className="text-gray-600">Our team consists of veteran developers and system architects.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs mt-1">✓</div>
                <div>
                  <h4 className="font-bold text-gray-800">Scalable Solutions</h4>
                  <p className="text-gray-600">We build systems that grow with your user base, not against it.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs mt-1">✓</div>
                <div>
                  <h4 className="font-bold text-gray-800">Security First</h4>
                  <p className="text-gray-600">Every line of code and server config is audited for maximum safety.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Call to Action (Bottom) */}
      <section className="bg-primary py-16 px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Business?</h2>
        <Link 
          to="/contact" 
          className="inline-block bg-white text-primary hover:bg-blue-50 px-10 py-4 rounded-full font-bold transition-all shadow-xl"
        >
          Get Started Today
        </Link>
      </section>
    </main>
  );
};

export default Home;