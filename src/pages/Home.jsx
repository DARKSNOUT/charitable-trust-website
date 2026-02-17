import React from 'react';
import { motion } from 'framer-motion';
import { NGO_DATA } from '../content';
import { Play, ShieldCheck, Heart, ArrowDown, BookOpen, HeartPulse, Apple, Activity, Trash2, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-stone-50 overflow-x-hidden">
      
      {/* --- CHAPTER 1: THE FOUNDATION (Summary & Hero) --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-stone-900">
          <div className="absolute inset-0 bg-nature/40 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-stone-900/90 z-10" />
          {/* Video Placeholder */}
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-60 grayscale">
            <source src="/path-to-your-intro-video.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 text-center px-6 max-w-5xl">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.3em]">
            <ShieldCheck size={14} className="text-trustGreen" /> Reg No. {NGO_DATA.registration} 
          </motion.div>
          <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl md:text-8xl font-black text-white leading-none mb-8 uppercase">
            Your Dream <br /><span className="text-nature italic font-light">Charitable Trust</span>
          </motion.h1>
          <p className="text-white/80 text-lg max-w-3xl mx-auto leading-relaxed mb-12 italic">
            "A non-government, non-religious, non-profitable social welfare trust activity working for betterment of the society through various social activities from many years in the state of Gujarat." [cite: 10]
          </p>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-3xl max-w-xl mx-auto mb-12">
            <p className="text-white text-sm font-medium">"Your Dream Charitable Trust Ankleshwar seeks donation so that it can be used to provide Education, Healthy food, Medical Support, Essentials Kits to the poor People." [cite: 8]</p>
          </div>
          <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-white/30"><ArrowDown size={40} className="mx-auto" /></motion.div>
        </div>
      </section>

      {/* --- CHAPTER 2: ESSENTIAL SERVICES (Points 1, 2, 3) --- */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">
          {/* Point 1: Education */}
          <motion.div whileHover={{ y: -10 }} className="p-10 rounded-[3rem] bg-stone-50 border border-stone-100 flex flex-col items-center text-center">
            <div className="bg-nature/10 p-5 rounded-3xl text-nature mb-8"><BookOpen size={40} /></div>
            <h3 className="text-2xl font-bold mb-6 text-charcoal">Education Support</h3>
            <p className="text-stone-500 text-sm leading-relaxed">"To Provide Education facilities to Poor People in rural Adivasi area Like Fees & Note Books, Education Electronic Support in Dist. Bharuch & Gujarat state." [cite: 12, 13]</p>
          </motion.div>

          {/* Point 2: Medical */}
          <motion.div whileHover={{ y: -10 }} className="p-10 rounded-[3rem] bg-nature text-white flex flex-col items-center text-center shadow-2xl">
            <div className="bg-white/20 p-5 rounded-3xl text-white mb-8"><HeartPulse size={40} /></div>
            <h3 className="text-2xl font-bold mb-6">Medical Aid</h3>
            <p className="text-white/80 text-sm leading-relaxed">"To provide various medical camp & Health awareness Program, to arrange medical aid and other assistance necessary for living to the needy people who are incapable or handicapped or mentally / physically retarded and financially unfit." [cite: 14]</p>
          </motion.div>

          {/* Point 3: Nutrition */}
          <motion.div whileHover={{ y: -10 }} className="p-10 rounded-[3rem] bg-stone-50 border border-stone-100 flex flex-col items-center text-center">
            <div className="bg-nature/10 p-5 rounded-3xl text-nature mb-8"><Apple size={40} /></div>
            <h3 className="text-2xl font-bold mb-6">Healthy Food</h3>
            <p className="text-stone-500 text-sm leading-relaxed">"To provide poor people with healthy Food and essential kits and to fulfill the critical need of healthy food and also keep the families healthy and safe." [cite: 15]</p>
          </motion.div>
        </div>
      </section>

      {/* --- CHAPTER 3: HOLISTIC GROWTH (Points 4, 5) --- */}
      <section className="py-32 bg-stone-900 text-white relative">
        <div className="max-w-6xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-20">
          <div>
            <div className="inline-block p-4 bg-nature rounded-2xl mb-6"><Activity size={32} /></div>
            <h2 className="text-4xl font-bold mb-8">Yoga Activity</h2>
            <p className="text-stone-400 text-lg leading-relaxed mb-6">"It brings together physical and mental disciplines to achieve a peaceful body and mind; it helps manage stress and anxiety and keeps you relaxing." [cite: 17, 18]</p>
            <p className="text-stone-500 leading-relaxed italic border-l-2 border-nature pl-6">"Yoga asanas build strength, flexibility and confidence while improving respiration, energy and vitality." [cite: 19, 20]</p>
          </div>
          <div className="flex flex-col justify-center">
             <div className="aspect-video bg-white/5 rounded-[2rem] border border-white/10 flex items-center justify-center p-8 text-center">
                <p className="text-stone-400 text-sm italic">"To provide education tools for mental & physical activity." [cite: 16]</p>
                {/* VIDEO PLACEHOLDER FOR YOGA ACTIVITIES */}
             </div>
          </div>
        </div>
      </section>

      {/* --- CHAPTER 4: SOCIAL RESPONSIBILITY (Point 6) --- */}
      <section className="py-32 px-6 bg-earth/30 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
             <div className="aspect-square bg-white rounded-[4rem] shadow-xl overflow-hidden border-8 border-white">
                <img src="/path-to-swachh-bharat-img.jpg" alt="Swachh Bharat" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
             </div>
             <div className="absolute -top-4 -right-4 bg-nature text-white p-8 rounded-full"><Trash2 size={40} /></div>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-charcoal mb-8 uppercase tracking-tighter">Swacch Bharat</h2>
            <p className="text-stone-600 leading-relaxed text-lg italic">
              "As per initiation and directive of our honorable Prime Minister Shri Narendra Modiji every citizen of country has to shoulder responsibility to keep our environment as clean and neat as possible... swach activity in various area in Bharuch dist. Gujarat" [cite: 21, 22]
            </p>
          </div>
        </div>
      </section>

      {/* --- CHAPTER 5: THE COLLECTIVE (Point 7) --- */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex justify-center mb-10"><Users size={64} className="text-nature" /></div>
          <h2 className="text-5xl font-black text-charcoal mb-10 uppercase tracking-tighter">Teamwork</h2>
          <p className="text-xl text-stone-500 leading-relaxed mb-12">"Teamwork is the collaborative effort of a group to achieve a common goal or to complete a task in the most effective and efficient way." [cite: 23]</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Businessman', 'Corporate', 'Teachers', 'Doctors', 'Engineers', 'Builders', 'Manager', 'Accountant'].map((job) => (
              <div key={job} className="bg-stone-50 p-4 rounded-xl border border-stone-100 text-[10px] font-bold uppercase tracking-widest text-nature">{job}</div>
            ))}
          </div>
          <p className="mt-16 text-stone-600 font-medium italic">"Our NGO aim is to develop peaceful life among the people and we assure with our efforts we shall be successful in our projects." </p>
        </div>
      </section>

    </div>
  );
};

export default Home;