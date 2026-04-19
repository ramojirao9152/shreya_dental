import { useState } from 'react';
import { Link, useLocation, } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Menu, X } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const openWhatsAppConsultation = () => {
  const phone = "917022132084"; // include country code without +
  
  const message = `Hello, I would like to book a consultation.

Name:
Preferred Date:
Treatment:
Message:
`;

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
};
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <>
      <div className="bg-brand-primary text-white text-xs py-2 px-8 flex justify-center items-center font-medium relative z-[60]">
        ⭐ Free Dental checkup in April — Schedule your screening today!
      </div>
      <nav className="w-full py-4 px-8 flex justify-between items-center bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100 relative">
        <Link to="/" className="text-xl font-bold text-gray-800 tracking-tight">
          Dr. Shreya's Dental Abode
        </Link>
        <div className="hidden md:flex space-x-8 items-center text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative pb-1 ${
                location.pathname === link.path
                  ? 'text-brand-primary'
                  : 'text-gray-500 hover:text-brand-primary transition-colors'
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="underline"
                  className="absolute left-0 bottom-0 w-full h-[2px] bg-brand-primary"
                />
              )}
            </Link>
          ))}
        </div>
        <div className="flex items-center space-x-4">
          <button className="hidden md:block bg-brand-primary text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-brand-800 transition-colors shadow-md" onClick={openWhatsAppConsultation}>
            Book Appointment
          </button>
          <button 
            className="md:hidden text-gray-700 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown (Inside sticky nav so it stays positioned correctly) */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl z-40 overflow-hidden"
            >
              <div className="flex flex-col px-8 py-6 space-y-4">
                {links.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-lg font-medium ${
                      location.pathname === link.path ? 'text-brand-primary' : 'text-gray-700'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <hr className="border-gray-100 my-4" />
                <button className="bg-brand-primary text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-brand-800 transition-colors text-center shadow-md w-full" onClick={openWhatsAppConsultation}>
                  Book Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
