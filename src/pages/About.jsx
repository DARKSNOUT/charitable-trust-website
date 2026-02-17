import React from 'react';
import { motion } from 'framer-motion';
import { NGO_DATA } from '../content';
import { Quote, Users, Heart, Target, Compass, Eye, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-stone-50 text-charcoal">
      
      {/* --- SECTION 1: EDITORIAL HERO --- */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-nature/10 text-nature px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] mb-8"
        >
          <Shield size={14} /> Registered Public Trust {NGO_DATA.registration} {/*  */}
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-4xl md:text-6xl font-light leading-tight mb-8"
        >
          Dedicated to empowering communities <br />
          <span className="font-semibold italic text-nature">to realize their dreams.</span> {/* [cite: 45] */}
        </motion.h2>
        
        <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Your Dream Charitable Trust is a dedicated non-profit organization committed to empowering 
          individuals and communities to realize their dreams[cite: 45]. We believe that every dream deserves 
          the opportunity to flourish, and we provide the necessary support to turn aspirations into 
          tangible realities[cite: 46].
        </p>
      </section>

      {/* --- SECTION 2: THE TRUSTEE REFLECTION (Photo & Message) --- */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          {/* Photo Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-stone-100 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-stone-50">
              {/* PHOTO PLACEHOLDER: Insert Trustee's Photo [cite: 61] */}
              <img src="/trustee-photo.jpg" alt="Trustee" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-nature text-white p-10 rounded-[2.5rem] shadow-2xl hidden md:block">
              <Quote size={40} className="mb-4 opacity-50" />
              <p className="text-2xl italic font-light">"Sabka bhala ho <br/>sab such paye"</p> {/*  */}
            </div>
          </motion.div>

          {/* Text Side */}
          <div className="space-y-8">
            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-nature">From the Trustee</h3> {/* [cite: 38, 61] */}
            <div className="space-y-6 text-stone-600 leading-relaxed italic text-lg">
              <p>
                "As I reflect on the journey that birthed the Your Dream Charitable Trust on January 20, 2026, 
                a warm glow of purpose surrounds me[cite: 62]. From uncertainty, we emerged with a vision to empower 
                individuals through the essentials of mind, body, and spirit"[cite: 63].
              </p>
              <p>
                "Our mission is simple yet powerful: nurturing environments are key to thriving[cite: 64]. We believe 
                in the untapped potential within everyone, cultivating it through programs that intertwine play and purpose"[cite: 66].
              </p>
              <p>
                "Over the past year, initiatives like Yoga for All, which attracted 300 participants, and 
                Creative Learning workshops, benefiting over 500 students, have proven our impact"[cite: 68].
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: THE PHILOSOPHICAL PILLARS (Vision, Mission, Goal) --- */}
<section className="py-24 px-6 max-w-7xl mx-auto">
  <div className="grid md:grid-cols-3 gap-8">
    {[
      { 
        title: "Our Vision", 
        icon: <Eye className="text-nature" size={32} />, 
        text: "To create a world where dreams are not just aspirations but achievable goals for everyone, regardless of their background or circumstances[cite: 48]. We envision thriving communities where individuals are empowered to pursue their passions[cite: 49]." 
      },
      { 
        title: "Our Mission", 
        icon: <Compass className="text-nature" size={32} />, 
        text: "To provide resources, mentorship, and support to those in need, helping them overcome barriers and unlock their potential[cite: 51]. We strive to foster a culture of hope and resilience through educational programs[cite: 52]." 
      },
      { 
        title: "Our Goal", 
        icon: <Target className="text-nature" size={32} />, 
        text: "To enhance the quality of life for marginalized and underserved populations by facilitating access to opportunities that promote personal growth and community development[cite: 54]." 
      }
    ].map((pillar, i) => (
      <motion.div 
        key={i}
        whileHover={{ y: -10 }}
        className="bg-white p-12 rounded-[3rem] shadow-sm border border-stone-100"
      >
        <div className="mb-8">{pillar.icon}</div>
        <h4 className="text-2xl font-bold mb-6 text-charcoal uppercase tracking-tighter">
          {pillar.title}
        </h4>
        <p className="text-stone-500 text-sm leading-relaxed">
          {pillar.text}
        </p>
      </motion.div>
    ))}
  </div>
</section>

     
      {/* --- SECTION 4: BONDING (The Volunteer Mosaic) --- */}
      <section className="py-24 bg-stone-900 text-white px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <Users className="text-nature" size={40} />
              <h3 className="text-3xl font-light uppercase tracking-widest">Bonding</h3> {/* [cite: 36, 56] */}
            </div>
            <p className="text-stone-400 text-lg leading-relaxed mb-6">
              "The Essence of Volunteerism: We believe that true societal progress requires collaboration"[cite: 56]. 
              Guided by this principle, we have gathered every first Sunday for three years to celebrate your Dream Charitable Trust[cite: 57].
            </p>
            <p className="text-white/60 italic leading-relaxed">
              "Our core values of compassion, selflessness, and love have forged a caring family[cite: 58]. 
              The active participation of our volunteers and their families has been pivotal to our success"[cite: 60].
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 relative">
             {/* Activity Photo Mosaic Placeholders [cite: 31, 60, 73] */}
             <div className="space-y-4">
                <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center p-4">
                  <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] text-center italic">Volunteer Family Activity Photo</p>
                </div>
                <div className="aspect-[3/4] bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center p-4">
                  <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] text-center italic">Community Engagement Photo</p>
                </div>
             </div>
             <div className="pt-12 space-y-4">
                <div className="aspect-[3/4] bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center p-4">
                  <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] text-center italic">Team Spirit Photo</p>
                </div>
                <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center p-4">
                  <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] text-center italic">Creative Workshop Photo</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 5: OFFICIAL BOARD --- */}
      <section className="py-24 px-6 bg-earth/30">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="text-nature mx-auto mb-8" size={32} />
          <h3 className="text-2xl font-bold mb-12 uppercase tracking-widest text-charcoal">Board of Trustees</h3> {/* [cite: 3] */}
          <div className="grid md:grid-cols-2 gap-4">
            {NGO_DATA.trustees.map((name, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-stone-100 font-medium text-stone-600">
                {name} {/* [cite: 4, 5, 6, 7] */}
              </div>
            ))}
          </div>
          <p className="mt-12 text-[10px] uppercase tracking-[0.3em] text-stone-400">
            Registered with the Charity Commissioner of Bharuch, Gujarat [cite: 2]
          </p>
        </div>
      </section>

    </div>
  );
};

export default About;