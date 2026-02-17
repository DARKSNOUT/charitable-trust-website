import { motion } from 'framer-motion';
import { Heart, Phone, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100"
    >
      {/* Top Bar: Registration Info */}
      <div className="bg-trustBlue text-white text-[10px] py-1 px-4 flex justify-between items-center">
        <span>Reg. No. E-33838/Bharuch </span>
        <span className="italic">"Sabka bhala ho sab such paye" [cite: 67]</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Heart className="text-hopeOrange fill-hopeOrange" size={28} />
          <div className="flex flex-col">
            <span className="font-bold text-slate-800 leading-none text-lg">YOUR DREAM</span>
            <span className="text-[10px] tracking-widest text-slate-500 uppercase">Charitable Trust </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <a href="#" className="hover:text-trustBlue transition-colors">About Us</a>
          <a href="#" className="hover:text-trustBlue transition-colors">Our Projects</a>
          <a href="#" className="hover:text-trustBlue transition-colors">SMILE Project</a>
          <button className="bg-trustGreen text-white px-6 py-2 rounded-full font-bold hover:shadow-lg hover:shadow-trustGreen/30 transition-all flex items-center gap-2">
            Donate Now
          </button>
        </div>

        <Menu className="md:hidden text-slate-800" />
      </div>
    </motion.nav>
  );
};

export default Navbar;