import { motion } from 'framer-motion';
import { ShieldCheck, Crosshair, Droplets, Grid, Stethoscope, ArrowRight } from 'lucide-react';
import ProcessTimeline from '../components/ProcessTimeline';
import FAQ from '../components/FAQ';
import SEO from '../components/SEO';
import rootcanal from "../assets/rootcanal.jpg"
const Services = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Our Services | Root Canals, Aligners, Implants" 
        description="Comprehensive suite of premium oral healthcare services designed for your comfort. Specializing in Microscopic Endodontics and Invisalign." 
        keywords="dental services, root canal treatment, clear aligners, invisalign bengaluru, dental implants" 
      />
      
      {/* Centered Hero Section */}
      <section className="relative px-8 pt-16 pb-24 max-w-7xl mx-auto w-full flex flex-col items-center text-center bg-[#fcfdfd] border-b border-gray-100">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block bg-teal-100/50 text-teal-800 text-[10px] font-bold tracking-widest uppercase py-1 px-3 rounded-full mb-6"
        >
          EXCELLENCE IN CARE
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-8"
        >
          Precision <span className="italic font-normal text-teal-primary">Crafted</span> Smiles.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 mb-12 max-w-2xl text-lg leading-relaxed"
        >
          At The Clinical Atelier, we blend advanced dental science with artistic restorative techniques. Explore our comprehensive suite of premium oral healthcare services designed for your comfort.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          <div className="flex items-center space-x-2 text-sm text-gray-600 bg-white px-5 py-3 rounded-full border border-gray-100 shadow-sm">
             <ShieldCheck className="w-5 h-5 text-teal-500" />
             <span className="font-medium">Clinically Proven</span>
           </div>
           <div className="flex items-center space-x-2 text-sm text-gray-600 bg-white px-5 py-3 rounded-full border border-gray-100 shadow-sm">
             <Crosshair className="w-5 h-5 text-purple-500" />
             <span className="font-medium">Advanced Tech</span>
           </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="w-full max-w-5xl rounded-[3rem] overflow-hidden shadow-2xl h-[300px] md:h-[500px]"
        >
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop" 
            alt="Dental Setup" 
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Specialized Treatments */}
      <section className="py-24 px-8 bg-[#fcfdfd]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, amount: 0.2 }}
             className="flex justify-between items-end mb-16 border-b border-brand-primary pb-4"
          >
            <h2 className="text-3xl font-bold text-gray-900">Specialized Treatments</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Treatment 1 */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               whileHover={{ y: -5 }} 
               className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8"
            >
              <div className="flex-1 flex flex-col items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-primary mb-6">
                  <Droplets size={20} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Teeth Cleaning & Oral Hygiene</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Our signature prophylactic treatment utilizes ultrasonic scaling and air-polishing technology to remove biofilm, tartar, and surface stains without discomfort.
                </p>
                <div className="mt-auto text-brand-primary text-sm font-semibold flex items-center space-x-2 cursor-pointer hover:text-brand-800 transition-colors">
                  <span>Learn Procedure</span>
                  <ArrowRight size={16} />
                </div>
              </div>
              <div className="md:w-2/5 h-48 md:h-auto rounded-3xl overflow-hidden bg-gray-100">
               <img src={rootcanal} className="w-full h-full object-cover" alt="" />
                {/* <img src="https://images.unsplash.com/photo-1598256989417-640b3baff0eb?q=80&w=500&auto=format&fit=crop" alt="Cleaning" className="w-full h-full object-cover" /> */}
              </div>
            </motion.div>

            {/* Treatment 2 */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               transition={{ delay: 0.1 }}
               whileHover={{ y: -5 }} 
               className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 mb-6">
                  <Grid size={20} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Composite Cavity Fillings</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  We utilize tooth-colored resin composites that bond chemically to your tooth structure, providing both aesthetic seamlessness and structural integrity.
                </p>
              </div>
            </motion.div>

             {/* Treatment 3 */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               transition={{ delay: 0.2 }}
               whileHover={{ y: -5 }} 
               className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 mb-6">
                  <Stethoscope size={20} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Invisalign® Clear Aligners</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Achieve a perfectly aligned smile with virtually invisible, removable trays. Custom-engineered using 3D scanning technology for maximum precision and comfort.
                </p>
              </div>
            </motion.div>

            {/* Treatment 4 */}
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.2 }}
               transition={{ delay: 0.3 }}
               whileHover={{ y: -5 }} 
               className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col md:flex-row-reverse gap-8"
            >
              <div className="flex-1 flex flex-col justify-center">
                <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center text-cyan-600 mb-6">
                  <ShieldCheck size={20} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Advanced Root Canal Therapy</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Microscopic Endodontics allows us to save teeth that would otherwise be lost. Our painless RCT technique focuses on complete decontamination.
                </p>
                <div className="flex space-x-2">
                  <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold">Painless Tech</span>
                  <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold">Same-day Relief</span>
                </div>
              </div>
               <div className="md:w-2/5 h-48 md:h-auto rounded-3xl overflow-hidden bg-gray-100">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=500&auto=format&fit=crop" alt="RCT Tool" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <FAQ />

      {/* Info Banner Section */}
      <section className="py-24 px-8 bg-[#fcfdfd]">
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true, amount: 0.2 }}
           transition={{ duration: 0.5 }}
           className="max-w-5xl mx-auto bg-brand-primary rounded-[2.5rem] shadow-2xl p-16 text-center text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000')] opacity-10 mix-blend-overlay bg-cover bg-center"></div>
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-6">Experience the New Standard of<br />Dental Care</h2>
            <p className="text-brand-50 max-w-xl mx-auto mb-10 leading-relaxed">
              Your journey to a healthier, more confident smile begins with a single visit. Let Dr. Shreya and her team take care of your oral health with precision and serenity.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-white text-brand-primary px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-50 transition-colors">
                Book Your Visit
              </button>
              <button className="border border-white/30 text-white hover:bg-white/10 px-8 py-3 rounded-full font-semibold transition-colors">
                View Price List
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Services;
