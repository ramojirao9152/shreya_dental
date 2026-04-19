import { motion } from 'framer-motion';
import { Mail, ChevronDown, Map, Clock } from 'lucide-react';
import blogSmile from "../assets/blogSmile.jpg"
import dentalAnxiety from "../assets/dentalAnxiety.jpg"
const Blogs = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative px-8 pt-12 pb-16 max-w-7xl mx-auto w-full">
        <div className="text-[10px] font-bold text-teal-primary tracking-widest uppercase mb-4">
          KNOWLEDGE BASE
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6 md:mb-0"
          >
            Precision & Serenity <br />
            in <span className="text-teal-primary">Oral Education.</span>
          </motion.h1>
          {/* <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-2 bg-gray-100 p-1 rounded-full text-sm"
          >
            <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-medium shadow-sm">All Articles</button>
            <button className="text-gray-500 px-6 py-2 rounded-full font-medium hover:text-gray-900 transition-colors">Popular</button>
          </motion.div> */}
        </div>
        <p className="text-gray-500 mt-6 max-w-xl leading-relaxed">
          Explore our clinical atelier's collection of dental insights, procedure deep-dives, and wellness guides curated by Dr. Shreya.
        </p>
      </section>

      {/* Featured Article */}
      <section className="px-8 pb-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2 h-[400px] rounded-[2rem] overflow-hidden shadow-lg">
            <img src={blogSmile} alt="Invisalign" className="w-full h-full object-cover filter brightness-110" />

            {/* <img src="https://images.unsplash.com/photo-1598256989417-640b3baff0eb?q=80&w=1000&auto=format&fit=crop" alt="Invisalign" className="w-full h-full object-cover filter brightness-110" /> */}
          </div>
          <div className="md:w-1/2">
            <div className="flex items-center space-x-4 mb-6 text-xs font-bold uppercase tracking-wide">
              <span className="bg-[#4D5BFF] text-white px-3 py-1 rounded-full">Orthodontics</span>
              <span className="text-gray-400">12 Min Read</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">
              The Modern Smile: A Masterclass in Invisalign Care and Maintenance
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Precision orthodontics requires precise care. Discover the daily rituals and clinical secrets to maintaining your clear aligners for optimal results and lasting oral health.
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop" alt="Dr Shreya" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Dr. Shreya Singh</p>
                <p className="text-xs text-gray-400">Principal Dentist</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="px-8 pb-24 bg-[#fcfdfd]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Article 1 */}
          <motion.div whileHover={{ y: -5 }} className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm flex flex-col cursor-pointer">
            <div className="h-48 bg-gray-100">
               <img src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=500&auto=format&fit=crop" alt="Toothbrush" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <span className="text-[10px] font-bold text-teal-primary tracking-widest uppercase mb-3">HYGIENE</span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">The Architecture of a Perfect Morning Oral Routine</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                Beyond brushing: the multi-layered approach to clinical-grade cleanliness at home.
              </p>
              <span className="text-teal-600 text-sm font-semibold hover:text-teal-800 transition-colors">Read Analysis →</span>
            </div>
          </motion.div>

          {/* Article 2 */}
          <motion.div whileHover={{ y: -5 }} className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm flex flex-col cursor-pointer">
            <div className="h-48 bg-gray-100">
               <img src="https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=500&auto=format&fit=crop" alt="Clinic Chair" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <span className="text-[10px] font-bold text-purple-600 tracking-widest uppercase mb-3">COSMETIC</span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Luminous Smiles: The Science Behind Professional Whitening</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                Understanding enamel safety and the chemistry of professional-grade oxygenating agents.
              </p>
              <span className="text-teal-600 text-sm font-semibold hover:text-teal-800 transition-colors">Read Analysis →</span>
            </div>
          </motion.div>

          {/* Newsletter Card */}
          <motion.div whileHover={{ y: -5 }} className="bg-teal-primary text-white rounded-[2rem] shadow-lg p-8 flex flex-col justify-center text-center">
            <Mail className="w-8 h-8 text-teal-200 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">The Atelier Digest</h3>
            <p className="text-teal-50 text-sm leading-relaxed mb-8">
              Clinical insights and priority booking alerts delivered monthly to your inbox.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing to The Atelier Digest!"); }} className="w-full">
              <input type="email" required placeholder="email@address.com" className="w-full bg-teal-800/50 border border-teal-700/50 rounded-xl px-4 py-3 mb-4 text-sm text-white placeholder:text-teal-300 focus:outline-none focus:border-white transition-colors" />
              <button type="submit" className="w-full bg-white text-teal-primary font-bold py-3 rounded-xl hover:bg-gray-100 transition-colors text-sm">
                Subscribe
              </button>
            </form>
          </motion.div>

          {/* Article 3 */}
           <motion.div whileHover={{ y: -5 }} className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm flex flex-col cursor-pointer">
            <div className="h-48 bg-gray-100">
               <img src={dentalAnxiety} alt="Plants" className="w-full h-full object-cover" />

               {/* <img src="https://images.unsplash.com/photo-1496245970220-410c5da8cb08?q=80&w=500&auto=format&fit=crop" alt="Plants" className="w-full h-full object-cover" /> */}
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <span className="text-[10px] font-bold text-orange-500 tracking-widest uppercase mb-3">WELLNESS</span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Precision & Peace: Overcoming Dental Anxiety</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                How our serene environment and gentle clinical protocols transform the patient experience.
              </p>
              <span className="text-teal-600 text-sm font-semibold hover:text-teal-800 transition-colors">Read Analysis →</span>
            </div>
          </motion.div>

          {/* Article 4 (Wide) */}
           <motion.div whileHover={{ y: -5 }} className="md:col-span-2 bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm flex flex-col md:flex-row cursor-pointer">
            <div className="md:w-1/2 h-64 md:h-auto bg-gray-900 flex items-center justify-center p-8">
               <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=500&auto=format&fit=crop" alt="Implant" className="w-full h-full object-contain filter grayscale contrast-150 mix-blend-screen" />
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <span className="text-[10px] font-bold text-blue-600 tracking-widest uppercase mb-3">ADVANCED CARE</span>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">The Future of Restoration: Why Implants are the Gold Standard</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                A deep dive into biocompatibility and why structural integrity matters for your facial profile.
              </p>
              <span className="text-teal-600 text-sm font-semibold hover:text-teal-800 transition-colors">Read Analysis →</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 text-center">
          <button className="uppercase text-xs font-bold text-gray-500 tracking-widest hover:text-teal-primary transition-colors flex flex-col items-center mx-auto space-y-2">
            <span>Load More Articles</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </section>

    </div>
  );
};

export default Blogs;
