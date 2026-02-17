import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl">
          
          {/* Left: Contact Info */}
          <div className="p-12 md:p-20 text-white">
            <h2 className="text-trustGreen font-bold tracking-widest uppercase text-sm mb-4">Get In Touch</h2>
            <h3 className="text-4xl font-black mb-8 leading-tight">Join Our Journey <br/> of <span className="text-trustGreen">Compassion.</span></h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg"><MapPin className="text-trustGreen" size={20}/></div>
                <div>
                  <p className="font-bold">Registered Office</p>
                  <p className="text-slate-400 text-sm">FL- 204, The Taj, Harikrushna co op Hsg. Soc., Golden chokdi, G.I.D.C., Ankleshwar – 393002 </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-3 rounded-lg"><Phone className="text-trustGreen" size={20}/></div>
                <div>
                  <p className="font-bold">Cell Number</p>
                  <p className="text-slate-400 text-sm">9104335383 [cite: 29]</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-3 rounded-lg"><Mail className="text-trustGreen" size={20}/></div>
                <div>
                  <p className="font-bold">Email Address</p>
                  <p className="text-slate-400 text-sm">dreamcharitabletrust21@gmail.com [cite: 29]</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Donation Call to Action */}
          <div className="bg-slate-800 p-12 md:p-20 flex flex-col justify-center border-l border-white/5">
            <h4 className="text-2xl font-bold text-white mb-6">Support Our Mission</h4>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Your Dream Charitable Trust Ankleshwar seeks donations to provide Education, Medical Support, and Essentials Kits to poor people. Every contribution brings us closer to a more equitable society[cite: 55].
            </p>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-trustGreen text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-trustGreen/20 flex items-center justify-center gap-2"
            >
              Make a Donation <ExternalLink size={20}/>
            </motion.button>
            <p className="mt-4 text-center text-xs text-slate-500 italic uppercase tracking-widest">
              Reg. No. E / 3838 / BHARUCH [cite: 26]
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;