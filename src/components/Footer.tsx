import { Activity, Phone, Mail, MapPin, Truck, Shield, CreditCard } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-6 h-6 text-[#D32F2F]" />
              <span className="font-light tracking-wider text-lg">
                MEDICAL<span className="font-normal">EMERGENCY</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Complete online marketplace for emergency medical and rescue supplies. Trusted by healthcare professionals.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">
              Shop
            </h4>
            <ul className="space-y-3">
              {['Respiratory Equipment', 'Resuscitation Kits', 'Emergency Bags', 'First Aid Supplies'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-345 text-sm hover:text-white transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">
              Support
            </h4>
            <ul className="space-y-3">
              {['Product Guide', 'Shipping Info', 'Bulk Orders', 'FAQ'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-300 text-sm hover:text-white transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <Phone className="w-4 h-4 text-[#D32F2F]" />
                <span>+44 (0) 20 XXXX XXXX</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <Mail className="w-4 h-4 text-[#D32F2F]" />
                <span>sales@medical.net</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <MapPin className="w-4 h-4 text-[#D32F2F]" />
                <span>London, United Kingdom</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-y border-white/10 mb-12">
          <div className="flex items-start gap-4">
            <Truck className="w-5 h-5 text-[#D32F2F] mt-1 flex-shrink-0" />
            <div>
              <h5 className="text-white text-sm font-light mb-1">Fast Delivery</h5>
              <p className="text-gray-400 text-xs">24-hour dispatch across UK & Europe</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <CreditCard className="w-5 h-5 text-[#D32F2F] mt-1 flex-shrink-0" />
            <div>
              <h5 className="text-white text-sm font-light mb-1">Wholesale Pricing</h5>
              <p className="text-gray-400 text-xs">No minimum order requirements</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Shield className="w-5 h-5 text-[#D32F2F] mt-1 flex-shrink-0" />
            <div>
              <h5 className="text-white text-sm font-light mb-1">Quality Assured</h5>
              <p className="text-gray-400 text-xs">All products certified and tested</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2026 MedicalEmergency.net. Medical supply marketplace, architectural design.
            </p>
            <div className="flex gap-6">
              {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
