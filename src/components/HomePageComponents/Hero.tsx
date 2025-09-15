//ToDo
//1. Fix background image rendering across screen sizes.
//2. Add animations?

import { Phone } from "lucide-react";
import PlumberHero from "../../assets/plumber-hero.jpg";

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative bg-cover bg-center min-h-[90vh] flex items-center justify-center text-white"
      style={{
        backgroundImage: `url(${PlumberHero})`, // plumbing stock photo
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl px-6">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          ClearFlow Plumbing <br />
          <span className="text-CTA">Fast • Reliable • 24/7</span>
        </h1>

        <p className="mt-4 text-lg md:text-xl text-gray-200">
          Trusted plumbers serving Cape Town for all your leaks, geysers, and
          emergency plumbing needs.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+27219874356"
            className="flex items-center justify-center gap-2 bg-CTA text-primary font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
          >
            <Phone size={18} />
            Call Now
          </a>

          <a
            href="#contact"
            className="bg-white/90 text-primary font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-white transition"
          >
            Book Online
          </a>
        </div>

        {/* Trust Badges */}
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-300">
          <span className="bg-black/40 px-3 py-1 rounded-full">
            🚨 24/7 Emergency Service
          </span>
          <span className="bg-black/40 px-3 py-1 rounded-full">
            ✅ Licensed & Insured
          </span>
          <span className="bg-black/40 px-3 py-1 rounded-full">
            ⭐ 5-Star Local Reviews
          </span>
        </div>
      </div>
    </section>
  );
};
