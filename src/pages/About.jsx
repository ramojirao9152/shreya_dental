import { motion } from 'framer-motion';
import { Camera, Leaf, Smile, Phone, MapPin, Clock } from 'lucide-react';
import ContactBlock from '../components/ContactBlock';
import InstagramStrip from '../components/InstagramStrip';
import SEO from '../components/SEO';

const About = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#fcfdfd]">
      <SEO 
        title="About Dr. Shreya | MDS Prosthodontist" 
        description="Dr. Shreya Singh combines a decade of clinical precision with an artistic eye. Learn about our philosophy of precision and serenity at The Clinical Atelier." 
        keywords="dr shreya singh, prosthodontist bengaluru, dental clinic kodathi, dental atelier" 
      />
      
      {/* Hero Section */}
      <section className="relative px-8 pt-12 pb-24 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between border-b border-gray-100">
        <div className="md:w-1/2 z-10 pr-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-teal-100 text-teal-800 text-[10px] font-bold tracking-widest uppercase py-1 px-3 rounded-full mb-6"
          >
            EXPERT PROSTHODONTIST
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6"
          >
            Architecting <br />
            <span className="italic font-normal text-teal-primary">Confident</span> Smiles.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 mb-10 max-w-md leading-relaxed"
          >
            Dr. Shreya Singh (MDS) combines a decade of clinical precision with an artistic eye. Specializing in Prosthodontics, her philosophy centers on restorative excellence and patient-first serenity.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex space-x-12"
          >
            <div>
              <p className="text-3xl font-bold text-gray-900 mb-1">10+</p>
              <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">YEARS EXPERIENCE</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 mb-1">5k+</p>
              <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">HAPPY PATIENTS</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900 mb-1">MDS</p>
              <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">POST-GRADUATE</p>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="md:w-1/2 mt-12 md:mt-0 relative h-[450px] md:h-[600px] flex items-center justify-center"
        >
          {/* Collage background shape */}
          <div className="absolute inset-0 bg-teal-50 rounded-full scale-90 -z-10 blur-3xl opacity-50"></div>
          
          <div className="relative w-full h-full max-w-md mx-auto">
            {/* Main Portrait */}
            <div className="absolute top-0 right-0 w-3/4 h-[80%] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white z-20">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1000&auto=format&fit=crop" 
                alt="Dr Shreya Singh" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900/90 to-transparent p-6 text-white text-left">
                <p className="font-bold text-lg">Dr. Shreya Singh</p>
                <p className="text-xs opacity-80 uppercase tracking-widest mt-1">Principal Prosthodontist</p>
              </div>
            </div>

            {/* Overlapping Clinic Image */}
            <div className="absolute bottom-10 left-0 w-2/3 h-64 rounded-[2rem] overflow-hidden shadow-xl border-4 border-white z-30">
              <img 
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=600&auto=format&fit=crop" 
                alt="Clinic Detail" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Atelier Gallery & Philosophy */}
      <section className="py-24 px-8 bg-[#fcfdfd]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">The Clinical Atelier</h2>
              <p className="text-gray-500 text-sm max-w-lg leading-relaxed">
                Experience a environment where advanced dental technology meets the tranquility of a luxury spa. Every corner is designed for your comfort.
              </p>
            </motion.div>
            <motion.button 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               className="text-brand-primary text-sm font-semibold hover:text-brand-800 transition-colors hidden md:block"
            >
              View Facility Walkthrough →
            </motion.button>
          </div>

          <motion.div 
             initial={{ opacity: 0, y: 40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, amount: 0.2 }}
             className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24"
          >
            <div className="h-[600px] rounded-[2.5rem] overflow-hidden bg-gray-100 shadow-sm relative group">
               <img src="https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=1000&auto=format&fit=crop" alt="Clinical Setup" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[600px]">
               <div className="rounded-[2.5rem] overflow-hidden bg-orange-50 shadow-sm h-full relative group">
                  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=500&auto=format&fit=crop" alt="Waiting Area" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
               </div>
               <div className="rounded-[2.5rem] overflow-hidden bg-brand-50 shadow-sm h-full flex items-center justify-center p-8 relative group">
                 <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=500&auto=format&fit=crop" alt="Dentist Illustration" className="w-full h-full object-cover rounded-2xl transition-transform duration-1000 group-hover:scale-105" />
               </div>
               <div className="md:col-span-2 rounded-[2.5rem] bg-gradient-to-br from-brand-400 to-brand-primary shadow-sm h-full flex items-center justify-center text-white">
                 <Smile size={80} className="opacity-90" />
               </div>
            </div>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-16 items-center border-t border-gray-100 pt-24">
            <div className="md:w-1/2 space-y-12">
              <motion.div 
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true, amount: 0.2 }}
                 className="flex gap-6"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Camera size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Digital Smile Design</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">We use high-fidelity 3D imaging to preview your smile before we even begin treatment.</p>
                </div>
              </motion.div>
              <motion.div 
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true, amount: 0.2 }}
                 transition={{ delay: 0.1 }}
                 className="flex gap-6"
              >
                <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                  <Leaf size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Biomimetic Approach</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Minimally invasive techniques that preserve your natural tooth structure while ensuring longevity.</p>
                </div>
              </motion.div>
              <motion.div 
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true, amount: 0.2 }}
                 transition={{ delay: 0.2 }}
                 className="flex gap-6"
              >
                 <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-primary flex items-center justify-center shrink-0">
                  <Smile size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Patient Serenity</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">Designed for the dental-anxious patient, utilizing distraction therapy and gentle care protocols.</p>
                </div>
              </motion.div>
            </div>

            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               className="md:w-1/2 bg-gray-50 rounded-[2.5rem] p-12 relative"
            >
              <div className="text-[120px] absolute -top-8 -left-4 text-gray-200 font-serif leading-none opacity-50">"</div>
              <h2 className="text-3xl font-bold text-brand-primary mb-8 relative z-10">A Philosophy of <br/>Precision & Serenity</h2>
              <p className="text-gray-600 italic text-lg leading-relaxed mb-8 relative z-10 font-serif">
                "Restoring a smile is more than a clinical procedure—it's the restoration of confidence. In my atelier, we treat every tooth with the precision of an architect and the care of a healer."
              </p>
              <div className="relative z-10">
                <p className="font-bold text-gray-900 text-sm">– Dr. Shreya Singh</p>
                <p className="text-xs text-gray-500">MDS, Prosthodontics & Implantology</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <InstagramStrip />
      <ContactBlock />

    </div>
  );
};

export default About;
