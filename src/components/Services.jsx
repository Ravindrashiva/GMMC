import { services } from "../data/servicesData";

const Services = () => {
  return (
    <section className="py-16 px-6 bg-slate-50">
      <h2 className="text-3xl font-bold text-center mb-10">
        Our Services
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services && services.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-5 hover:shadow-lg transition duration-300"
          >
            <img
              src={item.img}
              alt={item.title}
              className="rounded mb-4 w-full h-48 object-cover"
            />

            <h3 className="text-xl font-semibold mb-2">
              {item.title}
            </h3>

            <p className="text-gray-600 text-sm">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;