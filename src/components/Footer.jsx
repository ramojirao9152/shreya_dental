import { Link } from 'react-router-dom';
import { MapPin, Globe, Phone, Mail } from 'lucide-react';

const TwitterIcon = () => (
  <svg className="w-5 h-5 cursor-pointer hover:text-brand-accent transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4.01c-1 .49-1.98.689-3 .99-1.121-1.265-2.783-1.335-4.38-.737S11.977 6.323 12 8v1c-3.245.083-6.135-1.395-8-4 0 0-4.182 7.433 4 11-1.872 1.247-3.739 2.088-6 2 3.308 1.803 6.913 2.423 10.034 1.517 3.58-1.04 6.522-3.723 7.651-7.742a13.84 13.84 0 0 0 .497-3.753C20.18 7.773 21.692 5.25 22 4.009z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5 cursor-pointer hover:text-brand-accent transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Footer = () => {
  return (
    <div className="flex flex-col w-full relative z-10 w-full mt-10">
      
      {/* Full Width Map Banner */}
      <div className="w-full h-80 bg-gray-200 relative shadow-inner border-t border-gray-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15556.784534572234!2d77.691763!3d12.895085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13264b3ef77d%3A0x63391d17da141b71!2sKodathi%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1689260000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-700"
        ></iframe>
        <div className="absolute top-8 left-8 md:left-16 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-2xl max-w-sm border border-white">
          <h4 className="text-gray-900 font-bold mb-2 flex items-center space-x-2 text-lg">
            <MapPin className="w-5 h-5 text-brand-primary" />
            <span>Visit the Clinic</span>
          </h4>
          <p className="mb-4 text-sm leading-relaxed text-gray-600 font-medium">
            ANAAYA BLISS LAYOUT, AB-3, Sarjapur Rd, Kodathi, Bengaluru, Karnataka 560035.
          </p>
          <div className="flex items-center space-x-2 text-sm text-brand-primary font-bold">
            <Phone className="w-4 h-4" />
            <span>070221 32084</span>
          </div>
        </div>
      </div>

      {/* Main Dark Footer */}
      <footer className="bg-brand-primary text-brand-light pt-20 pb-8 px-8 text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 pr-0 md:pr-12">
            <h3 className="text-white text-2xl font-bold mb-6">Dr. Shreya's Dental Abode</h3>
            <p className="leading-relaxed mb-8 text-brand-light/70 text-base max-w-md">
              Setting the gold standard in dental aesthetics and precision care. Experience the brilliance of modern dental wellness with Dr. Shreya Singh.
            </p>
            <div className="flex space-x-5 text-white/50">
              <Globe className="w-6 h-6 cursor-pointer hover:text-brand-accent transition-colors" />
              <TwitterIcon />
              <InstagramIcon />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-wide uppercase mb-6 text-xs opacity-90">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-brand-light/70 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-brand-light/70 hover:text-white transition-colors">About Dr. Shreya</Link></li>
              <li><Link to="/services" className="text-brand-light/70 hover:text-white transition-colors">Treatments</Link></li>
              <li><Link to="/blogs" className="text-brand-light/70 hover:text-white transition-colors">Patient Cases</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-wide uppercase mb-6 text-xs opacity-90">Support</h4>
            <ul className="space-y-4">
              <li><Link to="#" className="text-brand-light/70 hover:text-white transition-colors">Emergency Care</Link></li>
              <li><Link to="#" className="text-brand-light/70 hover:text-white transition-colors">Book an Appointment</Link></li>
              <li><Link to="#" className="text-brand-light/70 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="text-brand-light/70 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center border-t border-brand-light/10 pt-8 text-xs text-brand-light/50">
          <p>© 2024 Dr. Shreya's Dental Abode. Precision in Every Smile.</p>
          <p className="mt-4 md:mt-0">Designed exclusively for Anaaya Bliss, Bengaluru.</p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
