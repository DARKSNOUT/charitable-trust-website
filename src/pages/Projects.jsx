import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smile, Utensils, HeartPulse, ShoppingBag, Sprout, Apple, 
  X, ArrowRight, BookOpen, Gift, Activity, Footprints, Users 
} from 'lucide-react';

// --- FULL DATA MAPPING FROM YOUR DOCUMENT ---
const projects = [
  {
    id: 1,
    title: "Fruit Kit Distribution",
    subtitle: "Healing at Civil Hospital",
    category: "Health & Care",
    color: "bg-red-400",
    textColor: "text-red-500",
    icon: <Apple size={32} className="text-white" />,
    heroStat: "Patients",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Nutrition is a crucial part of recovery."</p>
        <p>Your Dream Charitable Trust is thrilled to present a heartwarming initiative dedicated to enhancing health. Our passionate volunteers have taken to the halls of Civil Hospital and Government General Hospital, delivering nutritious fruit kits to every patient.</p>
        <p>Each kit is packed with essential vitamins and minerals to support healing. This initiative boosts physical health and spreads joy. Positive feedback from staff and patients shows how a simple healthy snack can uplift spirits.</p>
        <p className="font-bold">Goal: Transforming recovery dreams into reality, one fruit kit at a time.</p>
      </div>
    ),
    stats: [
      { label: "Location", value: "Civil Hospital" },
      { label: "Impact", value: "Every Patient" },
      { label: "Focus", value: "Recovery" }
    ]
  },
  {
    id: 2,
    title: "Tree Plantation",
    subtitle: "Roots for the Future",
    category: "Environment",
    color: "bg-green-600",
    textColor: "text-green-600",
    icon: <Sprout size={32} className="text-white" />,
    heroStat: "100+ Trees",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"We can all create a greener future."</p>
        <p>This year, we joyfully planted over 100 trees with the help of all ages! Each sapling we plant enhances our surroundings and supports wildlife, while fighting climate change.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>All Ages United:</strong> Kids and seniors came together to join our efforts.</li>
          <li><strong>Boosting Nature:</strong> Strengthening local ecosystems and deepening our love for nature.</li>
        </ul>
        <p>Together, we're establishing roots for a sustainable future.</p>
      </div>
    ),
    stats: [
      { label: "Trees Planted", value: "100+" },
      { label: "Volunteers", value: "All Ages" },
      { label: "Goal", value: "Sustainability" }
    ]
  },
  {
    id: 3,
    title: "Food Distribution",
    subtitle: "Joyous Celebrations",
    category: "Nutrition",
    color: "bg-yellow-500",
    textColor: "text-yellow-500",
    icon: <Utensils size={32} className="text-white" />,
    heroStat: "1,500 Kids",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Sowing seeds of hope and resilience."</p>
        <p>As the sun rises, we bring the promise of good food. In 2024, we impacted over <strong>1,000 families</strong>, turning food handouts into celebrations. From Moriyana's streets to Netrang's fields, we connected hunger relief with community spirit.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Nourishing Futures:</strong> Fostering healthier futures for kids who might go hungry.</li>
          <li><strong>Instilling Values:</strong> Teaching sharing, kindness, and support.</li>
          <li><strong>Reducing Insecurity:</strong> allowing families to focus on education.</li>
        </ul>
        <p>Our NGO proudly serves over <strong>1,500 children</strong> in various villages.</p>
      </div>
    ),
    stats: [
      { label: "Families", value: "1,000+" },
      { label: "Children", value: "1,500+" },
      { label: "Villages", value: "Various" }
    ]
  },
  {
    id: 4,
    title: "Community Fruit Drive",
    subtitle: "Fighting Food Insecurity",
    category: "Nutrition",
    color: "bg-orange-400",
    textColor: "text-orange-500",
    icon: <Apple size={32} className="text-white" />,
    heroStat: "700 Meals",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Connecting hearts through shared nutrition."</p>
        <p>In the past year, thanks to dedicated volunteers and farm partnerships, we distributed approx. <strong>700 meals</strong> to those in need, focusing on vulnerable groups like children and the elderly.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Nourishing Lives:</strong> Helped 200 families with fresh fruit.</li>
          <li><strong>Connecting Hearts:</strong> A celebration that unites diverse members.</li>
        </ul>
        <p>We are working towards a healthier community for everyone.</p>
      </div>
    ),
    stats: [
      { label: "Meals", value: "700+" },
      { label: "Families", value: "200+" },
      { label: "Focus", value: "Elderly/Kids" }
    ]
  },
  {
    id: 5,
    title: "SMILE Project",
    subtitle: "Adivasi Area Welfare",
    category: "Child Welfare",
    color: "bg-indigo-500",
    textColor: "text-indigo-500",
    icon: <Smile size={32} className="text-white" />,
    heroStat: "1,000 Kids",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Planting seeds of hope for brighter tomorrows."</p>
        <p>This year, the Smile Project brightened the lives of over <strong>1,000 rural kids</strong>. We uplifted <strong>600 boys and 400 girls</strong>, showing each one they matter.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Creative Fun:</strong> Workshops in sports and art sparked creativity.</li>
          <li><strong>Community Spirit:</strong> Delivered toys and learning tools.</li>
          <li><strong>Equitable Support:</strong> Ensuring every child feels valued.</li>
        </ul>
        <p>Our mission is to reach even more children, ensuring every one of them shines bright.</p>
      </div>
    ),
    stats: [
      { label: "Total Kids", value: "1,000+" },
      { label: "Boys", value: "600" },
      { label: "Girls", value: "400" }
    ]
  },
  {
    id: 6,
    title: "Share a Steel Plate",
    subtitle: "Bridging the Gap",
    category: "Sustainability",
    color: "bg-slate-600",
    textColor: "text-slate-600",
    icon: <Users size={32} className="text-white" />,
    heroStat: "1,000 People",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Not just filling stomachs, but fostering dignity."</p>
        <p>Our initiative seeks to bridge the gap between rich and poor. This year we nourished <strong>1,000 individuals</strong> grappling with food insecurity.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>200 Individuals</strong> provided with nutritious meals over the year.</li>
          <li><strong>500 Children</strong> receiving meals before school to improve focus.</li>
          <li><strong>50 Families</strong> received gardening tools and seeds for self-sustainability.</li>
          <li><strong>80%</strong> reported increased nutrition knowledge.</li>
        </ul>
      </div>
    ),
    stats: [
      { label: "Individuals", value: "1,000" },
      { label: "School Meals", value: "500" },
      { label: "Tools Given", value: "50 Families" }
    ]
  },
  {
    id: 7,
    title: "Shoes & Slippers",
    subtitle: "Nourishing Hope",
    category: "Dignity",
    color: "bg-amber-600",
    textColor: "text-amber-600",
    icon: <Footprints size={32} className="text-white" />,
    heroStat: "600 Pairs",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Every step matters."</p>
        <p>Through our initiative, we provide essential footwear to disadvantaged communities. We distributed over <strong>600 pairs of shoes and slippers</strong> to children and families in underserved areas.</p>
        <p>We also conducted awareness campaigns on the importance of proper footwear for health and well-being. Ensuring everyone has access to the comfort and protection they deserve.</p>
      </div>
    ),
    stats: [
      { label: "Footwear", value: "600 Pairs" },
      { label: "Impact", value: "Protection" },
      { label: "Status", value: "Ongoing" }
    ]
  },
  {
    id: 8,
    title: "Empowering Education",
    subtitle: "Urban & Rural",
    category: "Education",
    color: "bg-blue-600",
    textColor: "text-blue-600",
    icon: <BookOpen size={32} className="text-white" />,
    heroStat: "Thousands",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Fostering a love for learning."</p>
        <p>Our 2026-2027 initiatives focus on educational opportunities and vocational training. Last year, we distributed <strong>thousands of essential resources</strong> like books and stationery to empower underserved children.</p>
        <p>Looking ahead, we aim to expand our reach in rural areas and enhance community engagement for a brighter, more supportive educational environment.</p>
      </div>
    ),
    stats: [
      { label: "Resources", value: "Thousands" },
      { label: "Type", value: "Books/Tools" },
      { label: "Reach", value: "Rural/Urban" }
    ]
  },
  {
    id: 9,
    title: "Gift a Smile (Toys)",
    subtitle: "Universal Language",
    category: "Child Joy",
    color: "bg-pink-500",
    textColor: "text-pink-500",
    icon: <Gift size={32} className="text-white" />,
    heroStat: "1,000 Kids",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Igniting imaginations and building brighter futures."</p>
        <p>We distributed cricket bats, badminton rackets, volleyballs, and imaginative toys like dolls. 80% of children's development occurs through play.</p>
        <p>We’ve reached over <strong>1,000 children</strong> this year alone. Each toy brings laughter and learning, turning ordinary moments into extraordinary memories.</p>
      </div>
    ),
    stats: [
      { label: "Children", value: "1,000+" },
      { label: "Items", value: "Sports/Toys" },
      { label: "Goal", value: "Confidence" }
    ]
  },
  {
    id: 10,
    title: "Winter Relief",
    subtitle: "Warmth & Wellness",
    category: "Community Care",
    color: "bg-cyan-600",
    textColor: "text-cyan-600",
    icon: <ShoppingBag size={32} className="text-white" />,
    heroStat: "800 Items",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Restoring dignity through warmth."</p>
        <p>As winter's chill enveloped our community, we rallied to support those in need. Our drive distributed over <strong>300 winter jackets</strong> and <strong>500 pieces of clothing</strong>.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Immediate Comfort:</strong> Families felt a surge of warmth.</li>
          <li><strong>Restored Dignity:</strong> Quality clothing instilled self-worth.</li>
          <li><strong>United Community:</strong> Schools and businesses joined in.</li>
        </ul>
      </div>
    ),
    stats: [
      { label: "Jackets", value: "300+" },
      { label: "Clothing", value: "500+" },
      { label: "Total", value: "800+ Items" }
    ]
  },
  {
    id: 11,
    title: "Birthday Celebrations",
    subtitle: "Treasured Memories",
    category: "Joy",
    color: "bg-purple-500",
    textColor: "text-purple-500",
    icon: <Gift size={32} className="text-white" />,
    heroStat: "250 Kids",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"A sense of belonging."</p>
        <p>We organized birthday celebrations for over <strong>250 underprivileged children</strong>. Festivities included cake, games, and personal gifts. These events uplifted children's spirits and enhanced their mental well-being.</p>
        <p>Celebrations taught children kindness and sharing, promoting social development.</p>
      </div>
    ),
    stats: [
      { label: "Children", value: "250+" },
      { label: "Gifts", value: "Personalized" },
      { label: "Impact", value: "Mental Health" }
    ]
  },
  {
    id: 12,
    title: "Yoga Programs",
    subtitle: "Spreading Awareness",
    category: "Wellness",
    color: "bg-teal-500",
    textColor: "text-teal-500",
    icon: <Activity size={32} className="text-white" />,
    heroStat: "500 People",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Peaceful body and mind."</p>
        <p>Over <strong>500 community members</strong> participated in sessions guided by certified instructors who volunteered their expertise.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Improved Well-Being:</strong> Reduced stress and enhanced fitness.</li>
          <li><strong>Community Cohesion:</strong> Connected diverse individuals.</li>
          <li><strong>Mindfulness:</strong> Offered tools for stress management.</li>
        </ul>
      </div>
    ),
    stats: [
      { label: "Participants", value: "500+" },
      { label: "Instructors", value: "Certified" },
      { label: "Focus", value: "Mental Health" }
    ]
  },
  {
    id: 13,
    title: "Free Medical Camp",
    subtitle: "Sanctuary of Health",
    category: "Health",
    color: "bg-blue-400",
    textColor: "text-blue-500",
    icon: <HeartPulse size={32} className="text-white" />,
    heroStat: "Free Access",
    description: (
      <div className="space-y-4 text-stone-600">
        <p className="italic font-medium text-lg text-stone-800">"Smiles blossomed alongside stethoscopes."</p>
        <p>We transformed a local community center into a sanctuary of health. Volunteers provided essential check-ups, medications, and health education to families in need.</p>
        <p>Empowered families with knowledge to make informed health choices, proving that together, we can uplift lives.</p>
      </div>
    ),
    stats: [
      { label: "Service", value: "Check-ups" },
      { label: "Support", value: "Medicine" },
      { label: "Cost", value: "Free" }
    ]
  }
];

const Projects = () => {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="min-h-screen bg-stone-50 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-nature mb-4 tracking-tight">
            Our Impact <span className="font-bold italic">Dossier</span>
          </h2>
          <p className="text-stone-400 text-sm uppercase tracking-widest">
            Click any card to view the full report & gallery
          </p>
        </div>

        {/* --- THE GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`card-${project.id}`}
              onClick={() => setSelectedId(project.id)}
              className="group bg-white rounded-[2.5rem] p-8 cursor-pointer border border-stone-100 shadow-sm hover:shadow-xl transition-all relative overflow-hidden"
            >
              {/* Card Content */}
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className={`${project.color} p-4 rounded-2xl shadow-lg`}>
                    {project.icon}
                  </div>
                  <div className="text-right">
                     <p className={`text-2xl font-black ${project.textColor}`}>{project.heroStat}</p>
                     <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Impact</p>
                  </div>
                </div>
                
                <span className="inline-block px-3 py-1 rounded-full border border-stone-200 text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-3">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-stone-800 mb-1">{project.title}</h3>
                <p className="text-sm text-stone-500 italic">{project.subtitle}</p>
                
                <div className="mt-8 flex items-center text-nature font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  Open Dossier <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- THE DOSSIER MODAL --- */}
        <AnimatePresence>
          {selectedId && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-stone-900/60 backdrop-blur-md"
              />
              
              <motion.div
                layoutId={`card-${selectedId}`}
                className="bg-white w-full max-w-6xl max-h-[90vh] rounded-[3rem] shadow-2xl relative z-50 flex flex-col md:flex-row overflow-hidden"
              >
                {(() => {
                  const p = projects.find(item => item.id === selectedId);
                  if (!p) return null;
                  
                  return (
                    <>
                      {/* Close Button */}
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedId(null); }} 
                        className="absolute top-6 right-6 z-50 bg-white/50 p-2 rounded-full hover:bg-white transition-colors"
                      >
                        <X size={24} className="text-stone-800" />
                      </button>

                      {/* LEFT: The Story */}
                      <div className="md:w-1/2 p-10 md:p-14 overflow-y-auto bg-white">
                        <div className="flex items-center gap-4 mb-8">
                           <div className={`${p.color} p-3 rounded-xl text-white`}>{p.icon}</div>
                           <div>
                              <h2 className="text-3xl font-black text-stone-800 leading-none">{p.title}</h2>
                              <p className={`text-sm font-bold uppercase tracking-widest ${p.textColor}`}>{p.subtitle}</p>
                           </div>
                        </div>

                        <div className="prose prose-stone leading-relaxed mb-10">
                          {p.description}
                        </div>

                        {/* Stats Footer */}
                        <div className="grid grid-cols-3 gap-4 pt-8 border-t border-stone-100">
                           {p.stats.map((s, i) => (
                             <div key={i}>
                               <p className={`text-xl font-bold ${p.textColor}`}>{s.value}</p>
                               <p className="text-[9px] uppercase tracking-widest text-stone-400">{s.label}</p>
                             </div>
                           ))}
                        </div>
                      </div>

                      {/* RIGHT: The Gallery Grid */}
                      <div className="md:w-1/2 bg-stone-50 p-4 md:p-6 overflow-y-auto">
                        <div className="h-full flex flex-col gap-4">
                           {/* Main Large Image */}
                           <div className="flex-1 min-h-[250px] bg-stone-200 rounded-[2rem] border-4 border-white shadow-sm flex items-center justify-center relative group overflow-hidden">
                              <span className="text-xs font-bold uppercase tracking-widest text-stone-400 z-10">Main Photo Placeholder</span>
                              {/* <img src="..." className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /> */}
                           </div>
                           
                           {/* Secondary Images Row */}
                           <div className="h-48 grid grid-cols-2 gap-4">
                              <div className="bg-stone-200 rounded-[2rem] border-4 border-white shadow-sm flex items-center justify-center relative overflow-hidden">
                                 <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Photo 2</span>
                              </div>
                              <div className="bg-stone-200 rounded-[2rem] border-4 border-white shadow-sm flex items-center justify-center relative overflow-hidden">
                                 <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Photo 3</span>
                              </div>
                           </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Projects;