import { Wrench, Droplets, Clock, ThumbsUp } from "lucide-react";
import { Navbar } from "../components/utilities/Navbar";
import { Footer } from "../components/utilities/Footer";

export const OurStoryPage = () => {
  return (
    <>
    <Navbar />
      <section className="bg-gray-50">
        {/* Hero Section */}
        <div className="bg-primary text-white py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Our Story</h1>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            ClearFlow Plumbing has been serving Cape Town with reliable,
            affordable, and honest plumbing services — keeping homes and
            businesses flowing since day one.
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=60"
              alt="Plumber at work"
              className="rounded-2xl shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary">
              How It All Began
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              ClearFlow started with a simple mission: to provide plumbing
              services that customers could truly rely on. What began as a
              small, family-run business has grown into a trusted name across
              Cape Town, known for our fast response times, quality workmanship,
              and genuine care for our community.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Whether it’s a late-night emergency or a routine checkup, we
              believe every job deserves our full attention and expertise.
              That’s why so many local families and businesses count on
              ClearFlow year after year.
            </p>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-primary">Our Values</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              These are the principles that guide every service call, repair,
              and installation we do.
            </p>

            <div className="grid md:grid-cols-4 gap-8 mt-12">
              <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
                <Droplets className="w-10 h-10 text-CTA mx-auto" />
                <h3 className="mt-4 font-semibold text-lg">Reliability</h3>
                <p className="text-gray-600 mt-2 text-sm">
                  We show up when we say we will and get the job done right.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
                <Wrench className="w-10 h-10 text-CTA mx-auto" />
                <h3 className="mt-4 font-semibold text-lg">Expertise</h3>
                <p className="text-gray-600 mt-2 text-sm">
                  Years of hands-on experience ensure every repair is solid.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
                <Clock className="w-10 h-10 text-CTA mx-auto" />
                <h3 className="mt-4 font-semibold text-lg">24/7 Support</h3>
                <p className="text-gray-600 mt-2 text-sm">
                  Plumbing problems don’t wait — and neither do we.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
                <ThumbsUp className="w-10 h-10 text-CTA mx-auto" />
                <h3 className="mt-4 font-semibold text-lg">Customer First</h3>
                <p className="text-gray-600 mt-2 text-sm">
                  We treat your home or business like it’s our own.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Founder/Team Section (optional) */}
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-primary">Meet the Team</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Behind ClearFlow is a dedicated team of plumbers, technicians, and
              support staff who all share one goal — delivering the best service
              possible. Led by our founder, John Doe, ClearFlow has built its
              reputation on honesty, skill, and care.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We’re proud to be a local business serving local families and
              businesses, building long-term relationships built on trust.
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1597003126301-7a9d94d9f3fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=60"
              alt="ClearFlow Team"
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};
