import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react"; // icons
import { Link } from "react-router-dom";
import Logo from "../../assets/Logo.png";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-primary text-white p-2 flex flex-col lg:flex-row lg:items-center lg:justify-between shadow-md">
      <div className="flex items-center justify-between">
        <Link to="/">
          <div>
            <img src={Logo} alt="Logo" className="h-20 w-24" />
          </div>
        </Link>
        <div className="lg:hidden" onClick={toggleMenu}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } flex-col lg:flex lg:flex-row lg:items-center lg:gap-6 mt-5 lg:mt-0 bg-secondary lg:bg-transparent rounded-2xl p-4 lg:p-0 text-primary lg:text-white`}
      >
        {/* About Dropdown */}
        <div className="relative group">
          <button
            onClick={() => setAboutOpen(!aboutOpen)}
            className="flex items-center gap-1 hover:text-CTA"
          >
            About Us <ChevronDown size={16} />
          </button>
          {aboutOpen && (
            <div className="absolute left-0 mt-2 w-40 bg-white text-black rounded-lg shadow-lg p-2 z-50">
              <Link to="/story" className="block px-3 py-2 hover:bg-gray-100">
                Our Story
              </Link>
              <Link to="/meet" className="block px-3 py-2 hover:bg-gray-100">
                Meet the Team
              </Link>
              <a href="#careers" className="block px-3 py-2 hover:bg-gray-100">
                Careers
              </a>
            </div>
          )}
        </div>

        <div className="relative group">
          <button
            onClick={() => setServicesOpen(!servicesOpen)}
            className="flex items-center gap-1 hover:text-CTA"
          >
            Services <ChevronDown size={16} />
          </button>
          {servicesOpen && (
            <div className="absolute left-0 mt-2 w-44 bg-white text-black rounded-lg shadow-lg p-2 z-50">
              <Link to="/services/leak-repair" className="block px-3 py-2 hover:bg-gray-100">
                Leak Repairs
              </Link>
              <Link to="/services/toilets-drains" className="block px-3 py-2 hover:bg-gray-100">
                Toilets & Drains
              </Link>
              <Link to="/services/geyser-service" className="block px-3 py-2 hover:bg-gray-100">
                Geyser Services
              </Link>
              <Link
                to="/services/emergency-plumbing"
                className="block px-3 py-2 hover:bg-gray-100"
              >
                Emergency Plumbing
              </Link>
            </div>
          )}
        </div>

        <a href="#reviews" className="hover:text-CTA">
          Reviews
        </a>

        <Link
          to="/contact"
          className="hidden lg:inline bg-CTA text-primary font-semibold px-4 py-2 rounded-full hover:opacity-90 transition"
        >
          BOOK NOW
        </Link>
      </div>

      <div className="hidden lg:block text-right">
        <p className="text-xs">CALL US 24/7 FOR PLUMBING EMERGENCIES!</p>
        <a href="tel:+27219874356" className="font-bold text-lg hover:text-CTA">
          (021) 987 4356
        </a>
      </div>
    </nav>
  );
};
