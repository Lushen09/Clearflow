import { Star } from "lucide-react";

export const Testimonials = () => {
  // mock reviews
  const reviews = [
    {
      name: "Sarah M.",
      location: "Cape Town CBD",
      text: "ClearFlow was amazing! They fixed my burst pipe within an hour of calling. Professional and friendly service!",
      rating: 5,
    },
    {
      name: "Jason K.",
      location: "Claremont",
      text: "Honest pricing and quick response. They sorted out my blocked drain the same day. Highly recommend!",
      rating: 5,
    },
    {
      name: "Ayesha P.",
      location: "Sea Point",
      text: "Great customer service, explained everything clearly. I finally have hot water again thanks to their geyser repair!",
      rating: 5,
    },
  ];

  return (
    <section id="reviews" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-primary">
          What Our Customers <span className="text-CTA">Say</span>
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Trusted by homeowners across Cape Town — here’s why locals choose
          ClearFlow for their plumbing needs.
        </p>

        {/* Google Rating Badge */}
        <div className="mt-6 flex justify-center items-center gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="text-yellow-400 fill-yellow-400"
                size={22}
              />
            ))}
          </div>
          <span className="font-semibold text-gray-700">
            5.0 ★ Google Rating
          </span>
        </div>

        {/* Reviews Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl p-6 text-left hover:shadow-xl transition"
            >
              {/* Stars */}
              <div className="flex mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="text-yellow-400 fill-yellow-400"
                    size={20}
                  />
                ))}
              </div>

              <p className="text-gray-700 text-sm italic">"{review.text}"</p>

              <div className="mt-4">
                <p className="font-semibold text-primary">{review.name}</p>
                <p className="text-xs text-gray-500">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
