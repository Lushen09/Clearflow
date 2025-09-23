// //ToDo
// //1. Add images
// //2. Make clickabe and point to specific service component/page

import { Droplets, Wrench, Flame, AlertTriangle } from "lucide-react";
import RepairLeak from "../../assets/repair-leak.jpg";
import RepairToilet from "../../assets/repair-toilet.jpg";
import RepairGeyser from "../../assets/repair-geyser.jpg";
import RepairEmergency from "../../assets/repair-emergency.jpg";
import { Link } from "react-router-dom";

export const Services = () => {
  const services = [
    {
      id: "/services/leak-repair",
      title: "Leak Repairs",
      description:
        "Quick detection and repair for burst pipes, dripping taps, and hidden water leaks.",
      icon: <Droplets size={40} className="text-CTA" />,
      image: RepairLeak,
    },
    {
      id: "/services/toilets-drains",
      title: "Toilets & Drains",
      description:
        "Blocked drains, running toilets, and slow sinks fixed with professional tools and expertise.",
      icon: <Wrench size={40} className="text-CTA" />,
      image: RepairToilet,
    },
    {
      id: "/services/geyser-service",
      title: "Geyser Service",
      description:
        "Installation, repair, and maintenance for hot water systems and geysers of all types.",
      icon: <Flame size={40} className="text-CTA" />,
      image: RepairGeyser,
    },
    {
      id: "/services/emergency-plumbing",
      title: "Emergency Plumbing",
      description:
        "Rapid response for burst pipes, flooding, or urgent plumbing issues — available 24/7.",
      icon: <AlertTriangle size={40} className="text-CTA" />,
      image: RepairEmergency,
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Our <span className="text-CTA">Plumbing Services</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            From routine maintenance to plumbing emergencies, ClearFlow has you
            covered. Explore our most requested services below.
          </p>
        </div>

        {/* Alternating layout */}
        <div className="mt-16 space-y-20">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`flex flex-col md:flex-row items-center gap-10 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <img
                  src={service.image}
                  alt={service.title}
                  className="rounded-2xl shadow-lg w-full object-cover h-72 md:h-96"
                />
              </div>

              {/* Text */}
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-3">
                  {service.icon}
                  <h3 className="text-2xl font-semibold text-primary">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-4 text-gray-600">{service.description}</p>
                <Link
                  to={`#${service.id}`}
                  className="mt-6 inline-block bg-CTA text-primary font-semibold px-6 py-2 rounded-full shadow hover:scale-105 transition"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <Link
            to="/contact"
            className="bg-CTA text-primary font-semibold px-10 py-4 rounded-full shadow-lg hover:scale-105 transition"
          >
            Book a Service
          </Link>
        </div>
      </div>
    </section>
  );
};
