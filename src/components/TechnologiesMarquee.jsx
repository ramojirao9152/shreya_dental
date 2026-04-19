import { motion } from "framer-motion";

const TechnologiesMarquee = () => {
  const technologies = [
    "Invisalign", "Straumann", "3Shape", "Carestream Dental", 
    "Philips Zoom", "Nobel Biocare", "Dentsply Sirona",
    "Invisalign", "Straumann", "3Shape", "Carestream Dental", 
    "Philips Zoom", "Nobel Biocare", "Dentsply Sirona",
  ];

  return (
    <div className="py-12 bg-white border-y border-gray-100 overflow-hidden flex items-center relative z-10 w-full">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-20"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-20"></div>
      
      <div className="w-full flex space-x-16 overflow-hidden max-w-7xl mx-auto">
        <motion.div
          className="flex space-x-16 min-w-max items-center"
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          }}
        >
          {technologies.map((tech, idx) => (
            <span key={idx} className="text-xl md:text-2xl font-bold text-gray-200 uppercase tracking-widest whitespace-nowrap selection:bg-transparent">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TechnologiesMarquee;
