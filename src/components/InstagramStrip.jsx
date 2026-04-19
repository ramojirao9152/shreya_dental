import { motion } from 'framer-motion';
import smile from "../assets/smile.jpg"
const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg 
    className={`transition-colors ${className}`} 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const InstagramStrip = () => {
  const images = [
    "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600&auto=format&fit=crop",
    "smile",
    "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=600&auto=format&fit=crop",
  ];

  return (
    <section className="bg-transparent pt-16 pb-16 relative z-10 w-full flex justify-center px-8">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3 flex items-center justify-center space-x-3">
             <InstagramIcon size={28} className="text-brand-primary" />
             <span>Real Transformations</span>
          </h2>
          <p className="text-gray-500 font-medium">Follow <a href="#" className="text-brand-primary hover:underline">@drshreyasdentalabode</a> for more clinical insights.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className={`rounded-2xl overflow-hidden shadow-sm relative group cursor-pointer border border-gray-100 ${idx === 0 || idx === 3 ? 'md:mt-8' : ''} ${idx === 2 ? 'md:-mt-4' : ''}`}
              style={{ height: '240px' }}
            >
              {(idx==1) ?(<img src={smile} alt="Instagram post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />):
              (<img src={img} alt="Instagram post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />)}
              <div className="absolute inset-0 bg-brand-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <InstagramIcon className="text-white" size={32} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramStrip;
