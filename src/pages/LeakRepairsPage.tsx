import { Droplets } from "lucide-react";
import { CTABanner } from "../components/utilities/CTABanner";
import { Navbar } from "../components/utilities/Navbar";
import { Footer } from "../components/utilities/Footer";

export const LeakRepairsPage = () => {
  return (
    <>
      <Navbar />

      <section className="bg-gray-50">
        {/* Hero Section */}
        <div className="bg-primary text-white py-20 text-center">
          <Droplets className="w-12 h-12 mx-auto text-CTA" />
          <h1 className="text-4xl md:text-5xl font-bold mt-4">Leak Repairs</h1>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            Fast, reliable leak detection and repairs to protect your home from
            water damage.
          </p>
        </div>

        {/* Content Section */}
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1568598035424-7070bfc8d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=60"
              alt="Leak repair service"
              className="rounded-2xl shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary">
              Why Leak Repairs Matter
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Even the smallest leak can cause serious damage to your home over
              time — from mold growth to skyrocketing water bills. At ClearFlow,
              we take leaks seriously and respond quickly to prevent further
              damage.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Our team uses advanced leak detection methods to locate the
              problem quickly and carry out long-lasting repairs. Whether it’s a
              dripping tap, a burst pipe, or a hidden underground leak, we’ve
              got you covered.
            </p>
          </div>
        </div>

        {/* Approach Section */}
        <div className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-primary">Our Approach</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We don’t just patch leaks — we fix them at the source. Our process
              ensures long-term solutions that save you money and stress.
            </p>
            <ul className="mt-8 space-y-4 text-left text-gray-600">
              <li className="flex items-start space-x-3">
                <span className="text-CTA font-bold">✔</span>
                <p>
                  <strong>Inspection & Detection</strong> — identify the source
                  of the leak with precision tools.
                </p>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-CTA font-bold">✔</span>
                <p>
                  <strong>Quick Repairs</strong> — carry out immediate fixes to
                  stop the leak in its tracks.
                </p>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-CTA font-bold">✔</span>
                <p>
                  <strong>Permanent Solutions</strong> — replace damaged piping
                  and seal connections properly.
                </p>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-CTA font-bold">✔</span>
                <p>
                  <strong>Prevention</strong> — advice and maintenance tips to
                  help you avoid future leaks.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Banner */}
        <CTABanner />
      </section>

      <Footer />
    </>
  );
};
