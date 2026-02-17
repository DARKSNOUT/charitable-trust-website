import { motion } from 'framer-motion';

const Trustee = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Left: Content Area */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 md:p-20 flex-1"
          >
            <h2 className="text-trustBlue font-bold tracking-widest uppercase text-sm mb-4">
              From the Trustee
            </h2>
            <h3 className="text-3xl font-black text-slate-900 mb-6 leading-tight">
              A Warm Glow of Purpose
            </h3>
            <p className="text-slate-600 leading-relaxed mb-8 italic">
              "As I reflect on the journey that birthed Your Dream Charitable Trust, 
              we emerged with a vision to empower individuals through the essentials 
              of mind, body, and spirit."
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 p-4 rounded-2xl border-l-4 border-trustBlue">
                <p className="text-trustBlue font-bold text-lg">300+</p>
                <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Yoga Participants</p>
              </div>
              <div className="bg-green-50 p-4 rounded-2xl border-l-4 border-trustGreen">
                <p className="text-trustGreen font-bold text-lg">500+</p>
                <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Students Mentored</p>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed">
              Every success story affirms that, with the right resources, anyone can 
              achieve their aspirations. Together, let’s turn dreams into reality.
            </p>
          </motion.div>

          {/* Right: Signature/Quote Area */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-trustBlue p-12 md:p-20 text-white md:w-1/3 flex flex-col justify-center"
          >
            <div className="h-1 w-12 bg-trustGreen mb-6" />
            <p className="text-xl font-medium leading-relaxed mb-10">
              "Nurturing environments are key to thriving. We nurture play and purpose."
            </p>
            <div>
              <p className="text-2xl font-black tracking-wider uppercase">Your Dream</p>
              <p className="text-trustGreen font-bold">Charitable Trust</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Trustee;