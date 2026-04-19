import { motion } from 'framer-motion';

const ProcessTimeline = () => {
  const processes = [
    { number: "01", title: "Consultation & Scanning", desc: "A comprehensive digital scan and discussion of your aesthetic goals." },
    { number: "02", title: "Digital Smile Design", desc: "High-fidelity 3D imaging allows you to preview the exact expected results." },
    { number: "03", title: "Clinical Execution", desc: "Precision treatment in our luxury suite using minimally invasive techniques." },
    { number: "04", title: "Aftercare & Maintenance", desc: "Ongoing support and maintenance plans to ensure lasting oral health." }
  ];

  return (
    <section className="py-24 px-8 bg-brand-50/40 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, amount: 0.2 }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">The Clinical Pathway</h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">Our four-step methodology ensures predictability, precision, and patient comfort at every stage of your treatment.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {processes.map((proc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col relative overflow-hidden group"
            >
              <div className="text-5xl font-serif font-bold text-brand-primary/10 absolute -top-4 -right-2 transition-transform duration-500 group-hover:scale-110">
                {proc.number}
              </div>
              <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-800 font-bold flex items-center justify-center mb-6 z-10 text-sm">
                {proc.number}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3 z-10">{proc.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed z-10">{proc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
