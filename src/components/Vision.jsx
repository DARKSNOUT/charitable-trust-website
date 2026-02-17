import { motion } from 'framer-motion';

const Vision = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Animated Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-trustBlue font-bold tracking-widest uppercase text-sm mb-4">
              Our Purpose
            </h2>
            <h3 className="text-4xl font-black text-slate-900 mb-8 leading-tight">
              Realizing Dreams, <br />
              <span className="text-hopeOrange">Empowering Lives.</span>
            </h3>
            
            <div className="space-y-8">
              <div className="border-l-4 border-trustBlue pl-6">
                <h4 className="font-bold text-xl text-slate-800 mb-2">Our Vision</h4>
                <p className="text-slate-600 leading-relaxed">
                  To create a world where dreams are achievable goals for everyone, regardless of background or circumstances[cite: 48].
                </p>
              </div>

              <div className="border-l-4 border-trustGreen pl-6">
                <h4 className="font-bold text-xl text-slate-800 mb-2">Our Mission</h4>
                <p className="text-slate-600 leading-relaxed">
                  To provide resources, mentorship, and support to those in need, helping them overcome barriers and unlock their potential[cite: 51].
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Decorative Values Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-slate-900 rounded-[2rem] p-12 text-white relative"
          >
            <h4 className="text-2xl font-bold mb-6 italic">"Sabka bhala ho sab such paye" [cite: 67]</h4>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Our core values of compassion, selflessness, and love have forged a caring family of volunteers and professionals[cite: 58, 60].
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <p className="font-bold text-trustGreen">Health</p>
                <p className="text-xs text-slate-400">Mind & Body [cite: 63]</p>
              </div>
              <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                <p className="font-bold text-trustBlue">Education</p>
                <p className="text-xs text-slate-400">Tools for Growth [cite: 16]</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Vision;