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
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header (Different from Home Hero) */}
      <section className="bg-primary py-16 px-6 text-center text-white">
        <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
        <p className="text-blue-100 opacity-80">Have a question? We'd love to hear from you.</p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-8">
        
        {/* Contact Info & Map Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-blue-500">📍</span> Our Location
            </h3>
            {/* Map Embed */}
            <div className="w-full h-48 rounded-xl overflow-hidden bg-gray-200 mb-4">
              <iframe
                title="map"
                width="100%"
                height="100%"
                frameBorder="0"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3818.575646197302!2d74.577611!3d16.847472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1236ea1f84cfd%3A0x56d3a899f2cdf9e9!2sGenius%20Minds!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin"
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-sm text-gray-600">Siddhivinayak Landmark, Sangli, MH</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-sm font-bold text-gray-900">Email:</p>
            <p className="text-sm text-gray-600 mb-4">contact@geniusmindstech.com</p>
            <p className="text-sm font-bold text-gray-900">Phone:</p>
            <p className="text-sm text-gray-600">+91 98909 03383</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-lg border border-gray-50">
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                onChange={handleChange}
                required
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
              onChange={handleChange}
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Message"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
              onChange={handleChange}
              required
            ></textarea>
            <button className="bg-primary text-white font-bold py-4 rounded-xl hover:bg-blue-900 transition-all shadow-md">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;