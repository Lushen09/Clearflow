import { Phone, Mail, MapPin, Clock, Star } from "lucide-react";

export const ContactDetails = () => {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-8 space-y-6 text-primary" >
      <h3 className="text-2xl font-bold text-primary">ClearFlow Plumbing</h3>

      <div className="flex items-start space-x-3 ">
        <MapPin className="text-CTA w-6 h-6" />
        <p>123 Main Street, Cape Town, South Africa</p>
      </div>

      <div className="flex items-start space-x-3">
        <Phone className="text-CTA w-6 h-6" />
        <p>+27 21 555 1234</p>
      </div>

      <div className="flex items-start space-x-3">
        <Mail className="text-CTA w-6 h-6" />
        <p>support@clearflow.co.za</p>
      </div>

      <div className="flex items-start space-x-3">
        <Clock className="text-CTA w-6 h-6" />
        <p>
          Mon – Sat: 7am – 8pm
          <br />
          Emergency Service: 24/7
        </p>
      </div>

      {/* Google Rating Mock */}
      <div className="flex items-center space-x-2">
        <div className="flex text-yellow-500">
          <Star className="w-5 h-5 fill-current" />
          <Star className="w-5 h-5 fill-current" />
          <Star className="w-5 h-5 fill-current" />
          <Star className="w-5 h-5 fill-current" />
          <Star className="w-5 h-5 fill-current" />
        </div>
        <span className="text-gray-600">5.0 on Google</span>
      </div>
    </div>
  );
};
