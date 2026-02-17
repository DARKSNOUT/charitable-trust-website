import React from 'react';
import { motion } from 'framer-motion';
import { NGO_DATA } from '../content';
import { 
  Heart, Utensils, Smile, Trees, BookOpen, Gift, 
  ShoppingBag, Activity, Stethoscope, Footprints, 
  Calendar, Users, Quote 
} from 'lucide-react';

// 1. Icon Map: Converts string names from content.js to actual Components
const ICON_MAP = {
  Heart: Heart,
  Utensils: Utensils,
  Smile: Smile,
  Trees: Trees,
  BookOpen: BookOpen,
  Gift: Gift,
  ShoppingBag: ShoppingBag,
  Activity: Activity,
  Stethoscope: Stethoscope,
  Footprints: Footprints,
  Users: Users
};

const ImpactActivities = () => {
  // Safety check to prevent crashes if data is loading/missing
  if (!NGO_DATA || !NGO_DATA.projects) return null;

  return (
    <div className="min-h-screen bg-stone-50 overflow-hidden">
      
      {/* SECTION 1: EMOTIONAL HERO */}
      <section className="relative py-24 px-6 text-center">
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-nature/5 to-transparent -z-10" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-white border border-stone-200 text-nature font-bold text-xs uppercase tracking-[0.3em] mb-6 shadow-sm">
            Since Jan 20, 2026
          </span>
          <h1 className="text-5xl md:text-7xl font-light text-charcoal mb-8">
            A Year of <span className="font-serif italic text-nature">Meaningful Change.</span>
          </h1>
          <div className="relative inline-block">
            <Quote className="absolute -top-4 -left-6 text-nature/20 transform -scale-x-100" size={48} />
            <p className="text-xl text-stone-600 leading-relaxed italic max-w-2xl mx-auto relative z-10">
              "From uncertainty, we emerged with a vision to empower individuals through the essentials of mind, body, and spirit."
            </p>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: THE "BONDING" MANIFESTO */}
      <section className="px-6 mb-24">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-stone-900 text-white rounded-[3rem] p-10 md:p-16 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-nature/20 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mb-6 border border-white/20">
                <Users size={40} className="text-nature" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-widest mb-2">The Essence</h3>
              <p className="text-stone-400 text-sm">of Volunteerism</p>
            </div>
            
            <div className="md:w-2/3 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12">
              <h4 className="text-xl font-light italic mb-6 text-stone-300">
                "True societal progress requires collaboration."
              </h4>
              <p className="text-lg leading-relaxed mb-6 text-white/90">
                Guided by this principle, we have gathered <strong>every first Sunday for three years</strong>. 
                Our core values of <span className="text-nature font-bold">Compassion, Selflessness, and Love</span> have forged a caring family.
              </p>
              <div className="flex gap-4 items-center text-xs font-bold uppercase tracking-widest text-stone-500">
                <Calendar size={14} /> 
                <span>First Sunday Meetings</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: THE LIVING JOURNEY MAP */}
      <section className="max-w-5xl mx-auto px-6 pb-32 relative">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-stone-200 md:-translate-x-1/2 rounded-full" />

        <div className="space-y-20">
          {NGO_DATA.projects.map((project, index) => {
            const isEven = index % 2 === 0;
            // 2. Resolve the Icon Component
            const IconComponent = ICON_MAP[project.icon] || Heart;

            return (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                
                {/* Center Marker Icon */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-nature shadow-lg z-10 flex items-center justify-center text-nature">
                  <IconComponent size={20} />
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-stone-100 hover:shadow-xl transition-all duration-300 group">
                    
                    <div className={`flex items-center gap-2 mb-4 ${isEven ? 'md:justify-end' : ''}`}>
                      <span className="px-3 py-1 rounded-full bg-stone-100 text-[10px] font-bold uppercase tracking-widest text-stone-500">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-charcoal mb-3 group-hover:text-nature transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-stone-600 leading-relaxed mb-6 text-sm line-clamp-4">
                      {project.description}
                    </p>

                    <div className={`bg-nature/5 p-4 rounded-xl border-l-2 border-nature ${isEven ? 'md:text-right' : 'text-left'}`}>
                       <p className="text-xs font-bold text-nature uppercase tracking-wide mb-1">Impact Highlight</p>
                       <p className="text-stone-700 italic text-sm">"{project.impactHighlight}"</p>
                    </div>

                  </div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block w-1/2" />
                
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: CALL TO ACTION */}
      <section className="bg-nature py-24 px-6 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <Heart className="mx-auto mb-8 animate-pulse" size={64} />
          <h2 className="text-4xl md:text-6xl font-light mb-8 italic">"Make Magic Happen"</h2>
          <p className="text-lg md:text-xl text-white/80 mb-12 leading-relaxed">
            Together, we are sowing seeds of hope and resilience. Join our family and help us turn dreams into reality.
          </p>
          <button className="bg-white text-nature px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:bg-stone-100 transition-colors">
            Join Our Family
          </button>
        </div>
      </section>

    </div>
  );
};

export default ImpactActivities;