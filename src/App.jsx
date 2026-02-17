import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ImpactActivities from './pages/ImpactActivities';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-stone-50 font-sans text-charcoal">
        {/* Simple, Calm Navigation */}
        <nav className="bg-white border-b border-stone-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
            
            {/* Logo Area */}
            <Link to="/" className="flex flex-col group">
              <span className="font-bold text-nature text-xl tracking-tight uppercase group-hover:text-nature/80 transition-colors">
                Your Dream
              </span>
              <span className="text-[10px] text-stone-400 uppercase tracking-widest leading-none">
                Charitable Trust
              </span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex gap-8 text-sm font-medium items-center">
              <Link to="/" className="text-stone-600 hover:text-nature transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-stone-600 hover:text-nature transition-colors">
                About Us
              </Link>
              <Link to="/projects" className="text-stone-600 hover:text-nature transition-colors">
                Our Projects
              </Link>
              <Link to="/impact" className="text-stone-600 hover:text-nature transition-colors">
                Impact
              </Link>
              <Link to="/contact" className="bg-[#F4A261] text-white px-6 py-2.5 rounded-full hover:bg-[#E76F51] transition-all shadow-lg shadow-orange-500/20">
                Contact / Donate
              </Link>
            </div>

            {/* Mobile Menu Placeholder (Optional: Add Hamburger here if needed later) */}
            <div className="lg:hidden text-stone-400">
              {/* You can add a mobile menu icon here later */}
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/impact" element={<ImpactActivities />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <footer className="bg-white py-12 border-t border-stone-200">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <p className="text-lg font-light italic text-nature mb-4">"Sabka bhala ho sab such paye"</p>
            <p className="text-[10px] text-stone-400 uppercase tracking-widest">
              Reg. No. E-33838/Bharuch • Ankleshwar, Gujarat • © 2026 Your Dream Charitable Trust
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;