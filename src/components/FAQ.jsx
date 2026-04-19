import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { question: "Do you accept new patients?", answer: "Yes, Dr. Shreya is currently welcoming new patients. We offer priority booking for comprehensive consultations in our state-of-the-art diagnostic suite." },
  { question: "What should I expect during my first visit?", answer: "Your first visit includes a 3D digital scan, comprehensive oral health evaluation, and a personalized discussion about your aesthetic goals and any functional concerns you may have." },
  { question: "Are your treatments painful?", answer: "We practice 'Patient Serenity'. By utilizing advanced anesthetics, conscious sedation modalities, and precise, minimally invasive techniques, we ensure a virtually anxiety-free and painless experience." },
  { question: "How long does Invisalign treatment take?", answer: "Treatment times vary based on individual anatomy, but most of our patients complete their Invisalign journey within 6 to 18 months utilizing our advanced progress-tracking technology." },
  { question: "Do you offer flexible payment plans?", answer: "Yes! We believe premium dental care should be accessible. Our concierge team can help structure a customized, transparent payment plan that works for your timeline." }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-24 px-8 bg-white relative z-10 border-t border-gray-100">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Patient FAQ</h2>
          <p className="text-gray-500 text-sm">Answers to common questions regarding our clinical practice.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-100 rounded-[1.5rem] overflow-hidden bg-gray-50/50 hover:bg-gray-50 transition-colors">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <span className={`font-bold text-sm md:text-base ${openIndex === idx ? 'text-teal-primary' : 'text-gray-900'}`}>{faq.question}</span>
                <div className="shrink-0 ml-4">
                  {openIndex === idx ? <Minus className="text-teal-primary" size={20} /> : <Plus className="text-gray-400" size={20} />}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-8 pb-6 text-gray-500 text-sm leading-relaxed border-t border-gray-100/50 pt-4 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
