//ToDo
//1. Add CTA and animations?
//2. Add google review logo/badges
//3. Add images

import { Clock, BadgeCheck, ShieldCheck, PhoneCall } from "lucide-react";

export const WhyUS = () => {
  return (
    <section id="why-choose" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary">
          Why Choose <span className="text-CTA">ClearFlow?</span>
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          When plumbing emergencies strike, you need a team you can trust.
          Here’s why homeowners in Cape Town rely on us every day.
        </p>

        {/* Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1 */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition">
            <div className="flex justify-center mb-4">
              <Clock className="text-CTA" size={40} />
            </div>
            <h3 className="text-xl font-semibold text-primary">24/7 Service</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Day or night, we’re always ready to respond to your plumbing
              emergencies — fast and reliable.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition">
            <div className="flex justify-center mb-4">
              <BadgeCheck className="text-CTA" size={40} />
            </div>
            <h3 className="text-xl font-semibold text-primary">
              Licensed Experts
            </h3>
            <p className="mt-2 text-gray-600 text-sm">
              Our plumbers are fully licensed, insured, and trained to handle
              any plumbing issue — big or small.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition">
            <div className="flex justify-center mb-4">
              <ShieldCheck className="text-CTA" size={40} />
            </div>
            <h3 className="text-xl font-semibold text-primary">Upfront Pricing</h3>
            <p className="mt-2 text-gray-600 text-sm">
              No hidden fees, no surprises. We give you clear pricing before
              we start the job.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition">
            <div className="flex justify-center mb-4">
              <PhoneCall className="text-CTA" size={40} />
            </div>
            <h3 className="text-xl font-semibold text-primary">Friendly Support</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Our team is committed to great customer service and clear
              communication every step of the way.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
