import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {/* Logo & About */}
        <div>
          <h3 className="text-2xl font-bold text-CTA">ClearFlow</h3>
          <p className="mt-4 text-gray-200">
            Reliable plumbing solutions in Cape Town. From leaks to emergencies,
            our team is here 24/7 to keep your home flowing smoothly.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-200">
            <li>
              <a href="/" className="hover:text-CTA">
                Home
              </a>
            </li>
            <li>
              <a href="/services" className="hover:text-CTA">
                Services
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-CTA">
                About
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-CTA">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
          <ul className="space-y-3 text-gray-200">
            <li className="flex items-start space-x-2">
              <MapPin className="w-5 h-5 text-CTA" />
              <span>123 Main Street, Cape Town</span>
            </li>
            <li className="flex items-start space-x-2">
              <Phone className="w-5 h-5 text-CTA" />
              <span>+27 21 555 1234</span>
            </li>
            <li className="flex items-start space-x-2">
              <Mail className="w-5 h-5 text-CTA" />
              <span>support@clearflow.co.za</span>
            </li>
          </ul>

          {/* Socials */}
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-CTA">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-CTA">
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} ClearFlow Plumbing. All rights reserved.
      </div>
    </footer>
  );
};
