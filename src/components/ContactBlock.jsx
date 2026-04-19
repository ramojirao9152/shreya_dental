import { useState } from 'react';
import { Phone, MapPin, Clock, CheckCircle } from 'lucide-react';

const ContactBlock = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/ramojirao9152@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
          _subject: `New Lead from ${formData.name}`,
          _template: "table"
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: '', phone: '', email: '', message: '' });
      } else {
        alert("Something went wrong. Please try calling us directly.");
      }
    } catch (error) {
      alert("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 px-8 relative z-10 w-full flex justify-center bg-transparent" id="contact">
      <div className="max-w-6xl w-full rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row bg-white border border-gray-100 relative">
        
        {/* Left Side: Info */}
        <div className="bg-brand-primary text-white p-12 md:p-16 md:w-5/12 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-800 rounded-full blur-[100px] -z-10"></div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
            Let's Craft Your 
            <br />Perfect Smile
          </h2>
          <p className="text-brand-50 text-sm mb-12 opacity-90 leading-relaxed font-medium">
            Book a consultation at our suite. Provide your details below and our concierge will get back to you within 2 hours.
          </p>
          
          <div className="space-y-8 text-sm mt-auto z-10">
            <div className="flex items-start space-x-4">
              <Phone className="w-5 h-5 text-brand-300 mt-1" />
              <div>
                <p className="text-brand-200 text-xs uppercase tracking-wider mb-1 font-bold">Call Us</p>
                <p className="font-semibold text-lg">070221 32084</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <MapPin className="w-5 h-5 text-brand-300 mt-1" />
              <div>
                <p className="text-brand-200 text-xs uppercase tracking-wider mb-1 font-bold">Visit Us</p>
                <p className="font-medium text-base leading-snug">
                  ANAAYA BLISS LAYOUT<br/>
                  AB-3, Sarjapur Rd, Kodathi<br/>
                  Bengaluru, Karnataka 560035
                </p>
              </div>
            </div>
             <div className="flex items-start space-x-4">
              <Clock className="w-5 h-5 text-brand-300 mt-1" />
              <div>
                <p className="text-brand-200 text-xs uppercase tracking-wider mb-1 font-bold">Hours</p>
                <p className="font-medium text-base leading-snug">Mon - Fri: 7:30 AM - 9:00 PM<br/>Sat: 8:00 AM Onwards</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Side: Form */}
        <div className="p-12 md:p-16 md:w-7/12 flex flex-col justify-center bg-gray-50/50">
          {isSuccess ? (
             <div className="flex flex-col items-center justify-center h-full text-center py-12 animate-in fade-in zoom-in duration-500">
               <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                 <CheckCircle size={40} />
               </div>
               <h3 className="text-3xl font-bold text-gray-900 mb-4">Request Received!</h3>
               <p className="text-gray-500 max-w-md">
                 Thank you for reaching out. Our clinical concierge will contact you shortly to confirm your appointment details.
               </p>
               <button 
                 onClick={() => setIsSuccess(false)}
                 className="mt-8 text-brand-primary font-bold hover:underline"
               >
                 Submit Another Request
               </button>
             </div>
          ) : (
            <>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Request an Appointment</h3>
              <form className="space-y-6" onSubmit={handleSubmit}>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Enter Full Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="E.g. John Doe" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm transition-all shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Phone Number</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 XXXXX XXXXX" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm transition-all shadow-sm" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Email Address (Optional)</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="E.g. john@example.com" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm transition-all shadow-sm" />
                </div>

                 <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">How can we help you?</label>
                  <textarea rows={4} name="message" value={formData.message} onChange={handleChange} required placeholder="Briefly describe what you're looking for..." className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm transition-all shadow-sm resize-none"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold text-base hover:bg-brand-800 active:scale-[0.98] transition-all shadow-lg shadow-brand-900/20 mt-4 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Sending Request...</span>
                  ) : (
                    "Send Request"
                  )}
                </button>
                <p className="text-center text-xs text-gray-400 mt-4 font-medium">Your information is secure and fully encrypted.</p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactBlock;
