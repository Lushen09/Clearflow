import { ContactDetails } from "../components/ContactPageComponents/ContactDetails";
import { ContactForm } from "../components/ContactPageComponents/ContactForm";
import { ContactMap } from "../components/ContactPageComponents/ContactMap";
import { Footer } from "../components/utilities/Footer";
import { Navbar } from "../components/utilities/Navbar";

export const Contact = () => {
  return (
    <>
      <Navbar />
      <section className="py-16 bg-gray-50 min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-10">
          {/* Left side: form */}
          <ContactForm />

          {/* Right side: business info + map */}
          <div className="space-y-6">
            <ContactDetails/>
            <ContactMap />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};
