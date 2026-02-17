import { motion } from 'framer-motion';

const stats = [
  { label: "Children Fed", value: "1,500+", color: "text-trustBlue" },
  { label: "SMILE Project Kids", value: "1,000+", color: "text-hopeOrange" },
  { label: "Winter Jackets", value: "300+", color: "text-trustBlue" },
  { label: "Trees Planted", value: "100+", color: "text-trustGreen" }
];

const Impact = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-800 uppercase tracking-wider">Our Impact</h2>
          <div className="w-24 h-1 bg-hopeOrange mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm"
            >
              <h3 className={`text-4xl font-black ${stat.color} mb-2`}>{stat.value}</h3>
              <p className="text-slate-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;