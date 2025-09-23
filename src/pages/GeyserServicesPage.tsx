import { Flame } from "lucide-react";
import { CTABanner } from "../components/utilities/CTABanner";
import { Navbar } from "../components/utilities/Navbar";
import { Footer } from "../components/utilities/Footer";

export const GeyserServicesPage = () => {
  return (
    <>
      <Navbar />

      <section className="bg-gray-50">
        {/* Hero */}
        <div className="bg-primary text-white py-20 text-center">
          <Flame className="w-12 h-12 mx-auto text-CTA" />
          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Geyser Services
          </h1>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            Installation, maintenance, and repair of geysers to keep your hot
            water flowing.
          </p>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1581091870634-1a7f1f1423cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=60"
              alt="Geyser service"
              className="rounded-2xl shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary">
              Trusted Geyser Specialists
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              A faulty geyser can disrupt your daily routine and lead to costly
              water damage. At ClearFlow, we provide quick and reliable geyser
              repairs, replacements, and installations.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Whether you need a new geyser fitted or routine maintenance, our
              experts ensure your hot water system is safe, efficient, and
              long-lasting.
            </p>
          </div>
        </div>

        {/* Approach */}
        <div className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-primary">Our Approach</h2>
            <ul className="mt-8 space-y-4 text-left text-gray-600">
              <li>✔ Fast diagnostics and repairs</li>
              <li>✔ Professional installation of new geysers</li>
              <li>✔ Energy-efficient solutions</li>
              <li>✔ Preventative maintenance to extend geyser life</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <CTABanner />
      </section>

      <Footer />
    </>
  );
};
