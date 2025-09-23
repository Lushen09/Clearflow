import { AlertTriangle } from "lucide-react";
import { CTABanner } from "../components/utilities/CTABanner";
import { Navbar } from "../components/utilities/Navbar";
import { Footer } from "../components/utilities/Footer";

export const EmergencyServicesPage = () => {
  return (
  <>
    <Navbar />

      <section className="bg-gray-50">
      {/* Hero */}
      <div className="bg-primary text-white py-20 text-center">
        <AlertTriangle className="w-12 h-12 mx-auto text-CTA" />
        <h1 className="text-4xl md:text-5xl font-bold mt-4">Emergency Plumbing</h1>
        <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
          24/7 emergency plumbing services for burst pipes, flooding, and urgent repairs.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1607083204780-59573f5f39a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=60"
            alt="Emergency plumbing"
            className="rounded-2xl shadow-lg"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-primary">We’re Always On Call</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Plumbing disasters don’t wait for business hours. That’s why our team
            is available day and night to handle urgent situations like burst pipes,
            overflowing toilets, and major leaks.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            When emergencies strike, you can count on ClearFlow to respond quickly
            and get your plumbing under control.
          </p>
        </div>
      </div>

      {/* Approach */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-primary">Our Emergency Response</h2>
          <ul className="mt-8 space-y-4 text-left text-gray-600">
            <li>✔ 24/7 availability — we’re just a call away</li>
            <li>✔ Rapid response time</li>
            <li>✔ Immediate fixes to stop damage</li>
            <li>✔ Follow-up repairs for permanent solutions</li>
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
