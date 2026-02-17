import { NGO_DATA } from '../content';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => (
  <div className="py-20 px-6 max-w-5xl mx-auto">
    <h2 className="text-3xl font-light mb-12 text-nature">Contact & Donations</h2>
    
    <div className="grid md:grid-cols-2 gap-16">
      {/* Official Contact Details */}
      <section>
        <h3 className="text-xl font-medium text-nature mb-6">Official Address</h3>
        <div className="space-y-6">
          <div className="flex gap-4">
            <MapPin className="text-nature shrink-0" size={20} />
            <p className="text-sm text-stone-600 leading-relaxed">
              {NGO_DATA.address}
            </p>
          </div>
          <div className="flex gap-4 items-center">
            <Phone className="text-nature shrink-0" size={20} />
            <p className="text-sm text-stone-600">{NGO_DATA.phone}</p>
          </div>
          <div className="flex gap-4 items-center">
            <Mail className="text-nature shrink-0" size={20} />
            <p className="text-sm text-stone-600">{NGO_DATA.email}</p>
          </div>
        </div>
      </section>

      {/* Respectful Donation Section */}
      <section className="bg-white p-10 border border-stone-100 rounded-sm">
        <h3 className="text-xl font-medium text-nature mb-4">Support Our Mission</h3>
        <p className="text-sm text-stone-600 leading-relaxed mb-6">
          Your Dream Charitable Trust Ankleshwar seeks donations to provide Education, 
          Healthy food, Medical Support, and Essentials Kits to poor people.
        </p>
        <div className="pt-6 border-t border-stone-50">
          <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-2">Transparency Note</p>
          <p className="text-xs text-stone-500 italic">
            All contributions are used strictly for documented social welfare activities 
            for the betterment of society.
          </p>
        </div>
      </section>
    </div>
  </div>
);

export default Contact;