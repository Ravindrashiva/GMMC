import { services } from "../data/servicesData";

const ServicesPage = () => {
  return (
    <div>

      {/* 🔵 Hero Section */}
      <section className="bg-primary text-white text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Our Services
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          We provide end-to-end IT solutions tailored to your business needs.
        </p>
      </section>

      {/* 🔄 Services List */}
      <section className="py-20 px-6 max-w-6xl mx-auto">

        {services && services.map((service, index) => (
          <div
            key={index}
            className={`grid md:grid-cols-2 gap-10 items-center mb-20`}
          >

            {/* Image */}
            <img
              src={service.img}
              alt={service.title}
              className={`w-full h-72 object-cover rounded-lg shadow ${
                index % 2 !== 0 ? "md:order-2" : ""
              }`}
            />

            {/* Content */}
            <div className={`${index % 2 !== 0 ? "md:order-1" : ""}`}>
              <h2 className="text-3xl font-bold mb-4">
                {service.title}
              </h2>

              <p className="text-gray-600 mb-4">
                {service.desc}
              </p>

              <ul className="text-gray-500 space-y-2">
                <li>✔ High quality service delivery</li>
                <li>✔ Scalable and secure solutions</li>
                <li>✔ Expert team support</li>
              </ul>
            </div>

          </div>
        ))}

      </section>

    </div>
  );
};

export default ServicesPage;