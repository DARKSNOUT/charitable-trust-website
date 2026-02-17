import { motion } from 'framer-motion';
import { BookOpen, HeartPulse, Trash2, TreePine, Apple } from 'lucide-react';

const projects = [
  {
    title: "Education Support",
    desc: "Providing essential resources like books and stationery to children in Adivasi tribal areas[cite: 76, 154].",
    icon: <BookOpen />,
    color: "bg-blue-500"
  },
  {
    title: "Medical Aid",
    desc: "Offering free check-ups and medications through camps in underserved communities[cite: 77, 190].",
    icon: <HeartPulse />,
    color: "bg-red-500"
  },
  {
    title: "Swachh Bharat",
    desc: "Promoting hygiene and sanitation in Bharuch as per our Prime Minister's vision[cite: 21, 78].",
    icon: <Trash2 />,
    color: "bg-orange-500"
  },
  {
    title: "Food Distribution",
    desc: "Impacted over 1,500 children with monthly meals and fruit kits[cite: 103, 118].",
    icon: <Apple />,
    color: "bg-yellow-500"
  },
  {
    title: "Tree Plantation",
    desc: "Planted 100+ trees with volunteers of all ages for a greener future[cite: 88, 95].",
    icon: <TreePine />,
    color: "bg-green-500"
  }
];

const Projects = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Our Core Projects</h2>
            <p className="text-slate-600">
              Guided by compassion, our NGO is a group of Doctors, Engineers, and Corporate Professionals 
              working for the betterment of society[cite: 24, 58].
            </p>
          </div>
          <button className="text-trustBlue font-bold hover:underline">View All Activities</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group"
            >
              <div className={`${item.color} w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-6`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              <div className="absolute -bottom-2 -right-2 opacity-5 text-slate-900 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;