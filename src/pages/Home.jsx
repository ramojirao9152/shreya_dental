import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Sparkles, MapPin, Phone, Mail, Star, Droplets, Grid, Stethoscope, ArrowRight } from 'lucide-react';
import TechnologiesMarquee from '../components/TechnologiesMarquee';
import FAQ from '../components/FAQ';
import ContactBlock from '../components/ContactBlock';
import InstagramStrip from '../components/InstagramStrip';
import SEO from '../components/SEO';
import rootcanal from "../assets/rootcanal.jpg"
import alligner from "../assets/alligner.jpg"
import specialcare from "../assets/specialcare.jpg"
import { useNavigate } from 'react-router-dom';
const Home = () => {
  const navigate = useNavigate();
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
  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Premium Dental Clinic in Bengaluru" 
        description="Experience bespoke dental care where clinical precision meets a serene, premium environment. Top MDS Prosthodontist in Sarjapur, Kodathi." 
        keywords="dentist bengaluru, prosthodontist, root canal, clear aligners, dental clinic sarjapur" 
      />
      
      {/* Hero Section */}
      <section className="relative px-8 pt-12 pb-24 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-brand-50 text-brand-primary text-[10px] font-bold tracking-widest uppercase py-1 px-3 rounded-full mb-6"
          >
            • The Clinical Atelier
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6"
          >
            Your Smile,<br />
            <span className="italic font-normal text-brand-primary">Our Priority.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 mb-8 max-w-md leading-relaxed"
          >
            Experience bespoke dental care where clinical precision meets a serene, premium environment. Designed for the discerning patient.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex space-x-4"
          >
            <button className="bg-brand-primary text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all" onClick={openWhatsAppConsultation}>
              Book Appointment
            </button>
            <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition-all" onClick={() => navigate("/services")}>
              Our Services
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="md:w-1/2 mt-12 md:mt-0 relative"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop" 
              alt="Dentist" 
              className="w-full h-full object-cover filter brightness-90 bg-brand-900 mix-blend-multiply opacity-90"
            />
            {/* Overlay Gradient to give brand tint */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/60 to-transparent mix-blend-overlay"></div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-8 left-8 right-8 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-4 flex items-center space-x-4 text-white"
            >
              <div className="flex -space-x-3">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Happy Patient 1" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Happy Patient 2" />
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" className="w-10 h-10 rounded-full border-2 border-white object-cover" alt="Happy Patient 3" />
              </div>
              <div>
                <p className="font-bold text-sm">500+ Happy Smiles</p>
               <p className="text-xs text-white/80">Experience premium care.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <TechnologiesMarquee />

      {/* Bento Grid Services Section */}
      <section className="bg-brand-50 py-24 px-8 border-t border-gray-100 relative z-10 w-full overflow-hidden">
        {/* Background glow blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
             <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="inline-block bg-white text-brand-primary text-[10px] font-bold tracking-widest uppercase py-1 px-3 rounded-full mb-4 shadow-sm"
            >
              PREMIUM CLINICAL CARE
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Mastery in Every Discipline
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed"
            >
              Dr. Shreya blends cutting-edge dental science with a serene, patient-first approach. Explore our specialized clinic offerings below.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Hero Bento Card (Spans full width) */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               className="md:col-span-3 bg-brand-primary rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row text-white relative group"
            >
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200')] opacity-20 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"></div>
               <div className="w-full md:w-1/2 p-10 md:p-16 relative z-10 flex flex-col justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 text-white flex items-center justify-center mb-8 backdrop-blur-sm">
                    <Heart size={28} />
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Prosthodontics & Implants</h3>
                  <p className="text-brand-100 text-lg leading-relaxed mb-8 max-w-lg">
                    As an MDS specialist in Prosthodontics, Dr. Shreya crafts flawless functional replacements. From single-tooth titanium implants to entire mouth rehabilitation and ceramic crowning, we restore your chewing power and aesthetic confidence simultaneously.
                  </p>
                  <button className="bg-white text-brand-primary px-8 py-3 rounded-full font-bold w-max hover:bg-brand-50 transition-colors">
                    Explore Implant Options
                  </button>
               </div>
               <div className="hidden md:block w-1/2 relative">
                  <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&fit=crop" className="absolute h-[120%] w-full object-cover -right-10 -top-10 opacity-70 mix-blend-luminosity rounded-l-full" alt="Implants Core"/>
               </div>
            </motion.div>

            {/* Pillar 1 */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               className="bg-white rounded-[2rem] shadow-xl shadow-brand-primary/5 overflow-hidden flex flex-col group p-8"
            >
                <div className="w-12 h-12 rounded-2xl bg-brand-100 text-brand-primary flex items-center justify-center mb-6">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Painless Root Canals</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                  Using highly advanced Microscopic Endodontics and localized deep sedation, we completely disinfect and save your natural tooth with a virtually painless experience.
                </p>
                <div className="w-full h-48 rounded-xl overflow-hidden mt-auto">
                   <img src={rootcanal}  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Root Canal Microscopic" />
                   {/* <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=400&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Root Canal Microscopic" /> */}
                </div>
            </motion.div>

            {/* Pillar 2 */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               transition={{ delay: 0.1 }}
               className="bg-white rounded-[2rem] shadow-xl shadow-brand-primary/5 overflow-hidden flex flex-col group p-8"
            >
                <div className="w-12 h-12 rounded-2xl bg-brand-accent/20 text-brand-accent flex items-center justify-center mb-6">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Clear Aligners</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                  Achieve absolute perfection without metal brackets. We utilize state-of-the-art 3D intraoral scanners to map your bite instantly, creating custom, nearly invisible trays.
                </p>
                 <div className="w-full h-48 rounded-xl overflow-hidden mt-auto">
                   <img src={alligner}  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Root Canal Microscopic" />
                   {/* <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=400&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Clear Aligners Process" /> */}
                </div>
            </motion.div>

            {/* Pillar 3 */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               transition={{ delay: 0.2 }}
               className="bg-white rounded-[2rem] shadow-xl shadow-brand-primary/5 overflow-hidden flex flex-col group p-8"
            >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center mb-6">
                  <Droplets size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Preventive Care</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                  Our signature ultrasonic scaling and polishing protocols remove calculus. Combined with fluoride treatments and early decay detection via laser endpoints.
                </p>
                <div className="w-full h-48 rounded-xl overflow-hidden mt-auto">
                   <img src={specialcare}  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Root Canal Microscopic" />
                   {/* <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=400&fit=crop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Preventive Tools" /> */}
                </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-8 bg-gray-50 border-t border-gray-100 relative z-10 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.2 }}
             className="text-3xl font-bold text-gray-900 mb-12 text-center"
          >
             Patient Experiences
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, amount: 0.2 }}
                 className="bg-white p-8 rounded-[2rem] shadow-md shadow-gray-200/50 border border-gray-100 relative"
              >
                <div className="flex text-brand-accent mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic mb-8 relative z-10">
                  "The most peaceful dental experience I've ever had. Dr. Shreya is incredibly precise and explains everything thoroughly. My smile has never looked better."
                </p>
                <div className="flex items-center space-x-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-brand-50 overflow-hidden shadow-sm">
                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" className="w-full h-full object-cover" alt="Patient" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Eleanor Vance</p>
                    <p className="text-xs text-gray-400">Restorative Patient</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, amount: 0.2 }}
                 transition={{ delay: 0.1 }}
                 className="bg-white p-8 rounded-[2rem] shadow-md shadow-gray-200/50 border border-gray-100"
              >
                <div className="flex text-brand-accent mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic mb-8 relative z-10">
                  "I was incredibly nervous about my root canal, but the team's use of advanced sedation made it completely painless. Highly recommend the clinic."
                </p>
                <div className="flex items-center space-x-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-brand-50 overflow-hidden shadow-sm">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" className="w-full h-full object-cover" alt="Patient" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Michael Chen</p>
                    <p className="text-xs text-gray-400">Endodontic Care</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, amount: 0.2 }}
                 transition={{ delay: 0.2 }}
                 className="bg-brand-primary text-white p-8 rounded-[2rem] shadow-xl border border-brand-900"
              >
                <div className="flex text-brand-accent mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-white/80 text-sm leading-relaxed italic mb-8 relative z-10">
                  "Got my Invisalign done here. The 3D scanning is so cool and the aligners fit perfectly. The clinic is beautiful and the staff is absolutely amazing!"
                </p>
                <div className="flex items-center space-x-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-brand-800 overflow-hidden shadow-sm">
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" className="w-full h-full object-cover" alt="Patient" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Sarah Jenkins</p>
                    <p className="text-xs text-white/50">Orthodontics</p>
                  </div>
                </div>
              </motion.div>
          </div>
        </div>
      </section>

      <FAQ />

      <InstagramStrip />
      <ContactBlock />

    </div>
  );
};

export default Home;
