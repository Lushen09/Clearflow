import { Wrench } from "lucide-react";
import { CTABanner } from "../components/utilities/CTABanner";
import { Navbar } from "../components/utilities/Navbar";
import { Footer } from "../components/utilities/Footer";

export const ToiletDrainsPage = () => {
  return (
    <>
      <Navbar />

      <section className="bg-gray-50">
        {/* Hero */}
        <div className="bg-primary text-white py-20 text-center">
          <Wrench className="w-12 h-12 mx-auto text-CTA" />
          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Toilet & Drain Services
          </h1>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            Clearing clogs, fixing leaks, and keeping your drains running
            smoothly.
          </p>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1604328698692-c7b87a45048f?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=60"
              alt="Drain services"
              className="rounded-2xl shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary">
              Reliable Drain Solutions
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              From stubborn toilet clogs to slow-draining sinks, ClearFlow
              provides professional drain services that keep your plumbing
              flowing properly.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We use the latest tools to quickly identify and remove blockages
              while ensuring your pipes remain in excellent condition.
            </p>
          </div>
        </div>

        {/* Approach */}
        <div className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-primary">Our Approach</h2>
            <ul className="mt-8 space-y-4 text-left text-gray-600">
              <li>✔ Quick identification of clogs and backups</li>
              <li>✔ Safe, effective drain cleaning methods</li>
              <li>✔ Long-term solutions to prevent recurring issues</li>
              <li>✔ 24/7 emergency response for serious blockages</li>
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
