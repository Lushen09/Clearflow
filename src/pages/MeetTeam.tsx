import { Footer } from "../components/utilities/Footer";
import { Navbar } from "../components/utilities/Navbar";
import PlumberJohn from "../assets/plumber-john.jpg";
import PlumberMichael from "../assets/plumber-michael.jpg";
import PlumberJames from "../assets/plumber-james.jpg";
import PlumberDavid from "../assets/plumber-david.jpg";

export const MeetTeam = () => {
  return (
    <>
      <Navbar />

      <section className="bg-gray-50 min-h-screen">
        {/* Hero */}
        <div className="bg-primary text-white py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Meet Our Team</h1>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            At ClearFlow, our people are our biggest strength. Skilled,
            professional, and dedicated — meet the plumbers who keep Cape Town
            flowing smoothly.
          </p>
        </div>

        {/* Owner Highlight */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="bg-white shadow-lg rounded-2xl overflow-hidden md:flex items-center">
            <img
              src={PlumberJohn}
              alt="Owner"
              className="w-full md:w-1/3 h-[300px] object-cover"
            />
            <div className="p-8">
              <h2 className="text-2xl font-bold text-primary">John Doe</h2>
              <p className="text-gray-500">Founder & Master Plumber</p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                With over 20 years of plumbing experience, John founded
                ClearFlow to provide reliable, honest, and professional service
                to the Cape Town community. He leads the team with passion and
                dedication to top-quality work.
              </p>
            </div>
          </div>
        </div>

        {/* Team Members */}
        <div className="max-w-6xl mx-auto px-6 pb-20">
          <div className="grid md:grid-cols-3 gap-10">
            {/* Plumber 1 */}
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
              <img
                src={PlumberMichael}
                alt="Plumber 1"
                className="w-full h-[250px] object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-primary">
                  Michael Smith
                </h3>
                <p className="text-gray-500">Senior Plumber</p>
                <p className="mt-3 text-gray-600 text-sm">
                  Specializes in complex pipe installations and bathroom
                  remodels. Known for precision and problem-solving.
                </p>
              </div>
            </div>

            {/* Plumber 2 */}
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
              <img
                src={PlumberDavid}
                alt="Plumber 2"
                className="w-full h-[250px] object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-primary">
                  David Johnson
                </h3>
                <p className="text-gray-500">Plumbing Technician</p>
                <p className="mt-3 text-gray-600 text-sm">
                  Handles residential repairs and emergency calls with a
                  customer-first approach and attention to detail.
                </p>
              </div>
            </div>

            {/* Plumber 3 */}
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
              <img
                src={PlumberJames}
                alt="Plumber 3"
                className="w-full h-[250px] object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-primary">
                  James Williams
                </h3>
                <p className="text-gray-500">Plumber</p>
                <p className="mt-3 text-gray-600 text-sm">
                  Focuses on leak detection, drain cleaning, and keeping homes
                  safe from water damage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};
