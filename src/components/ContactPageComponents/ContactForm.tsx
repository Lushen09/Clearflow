import { useState } from "react";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thanks! We’ve received your request and will call you shortly.");
  };

  return (
    <section className="py- bg-gray-50 min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto px-6 w-full">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center">
          Contact <span className="text-CTA">ClearFlow</span>
        </h2>
        <p className="mt-4 text-gray-600 text-center">
          Need help with a plumbing issue? Fill out the form below and our
          friendly team will get back to you right away.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 bg-white shadow-lg rounded-2xl p-8 space-y-6"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border-gray-300 shadow-sm focus:border-CTA focus:ring-CTA"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border-gray-300 shadow-sm focus:border-CTA focus:ring-CTA"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email (optional)
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border-gray-300 shadow-sm focus:border-CTA focus:ring-CTA"
            />
          </div>

          {/* Service */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Service Needed *
            </label>
            <select
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border-gray-300 shadow-sm focus:border-CTA focus:ring-CTA"
            >
              <option value="">Select a service</option>
              <option value="Leak Repairs">Leak Repairs</option>
              <option value="Toilets & Drains">Toilets & Drains</option>
              <option value="Geyser Service">Geyser Service</option>
              <option value="Emergency Plumbing">Emergency Plumbing</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Preferred Date (optional)
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border-gray-300 shadow-sm focus:border-CTA focus:ring-CTA"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Job Details
            </label>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border-gray-300 shadow-sm focus:border-CTA focus:ring-CTA"
              placeholder="Tell us more about your plumbing issue..."
            ></textarea>
          </div>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-CTA text-primary font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
