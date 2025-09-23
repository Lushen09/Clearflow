export const CTABanner = () => {
  return (
    <div className="bg-CTA text-white py-12 mt-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left space-y-6 md:space-y-0">
        <h2 className="text-2xl md:text-3xl font-bold">
          Need Leak Repairs Today? We’re Just a Call Away.
        </h2>
        <a
          href="tel:+27215551234"
          className="bg-white text-CTA font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-gray-100 transition"
        >
          Call Now: (021) 555-1234
        </a>
      </div>
    </div>
  );
};
