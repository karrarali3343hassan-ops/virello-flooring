import { Link } from 'react-router-dom';
import {
  Hammer, Wrench, RefreshCw, Sparkles, RotateCcw,
  Settings, Layers, Trees, Square, AlignJustify, ArrowRight,
} from 'lucide-react';

const services = [
  { icon: Hammer, name: 'Installation', description: 'Expert installation of all flooring types with precision and care.' },
  { icon: Wrench, name: 'Repair', description: 'Fix scratches, gaps, squeaks, and damage quickly and cleanly.' },
  { icon: RefreshCw, name: 'Replacement', description: 'Full or partial floor replacement to refresh your entire space.' },
  { icon: Sparkles, name: 'Refinishing', description: 'Sand and refinish to bring old hardwood floors back to life.' },
  { icon: RotateCcw, name: 'Restoration', description: 'Comprehensive restoration of damaged or heavily worn flooring.' },
  { icon: Settings, name: 'Maintenance', description: 'Ongoing care and maintenance to keep your floors pristine.' },
  { icon: Layers, name: 'Subfloor Work', description: 'Solid subfloor preparation and repair for a perfect foundation.' },
  { icon: Trees, name: 'Hardwood', description: 'Timeless hardwood in a variety of species, widths, and finishes.' },
  { icon: Square, name: 'Vinyl', description: 'Durable, waterproof vinyl for any room in your home.' },
  { icon: AlignJustify, name: 'Laminate', description: 'Affordable, stylish laminate with the look of real wood.' },
];

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
              What We Offer
            </p>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-brand-brown">
              Our Services
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-brand-gold font-medium text-sm hover:gap-3 transition-all"
          >
            View All Services
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.name}
                className="group bg-white p-6 rounded-2xl hover:shadow-md border border-transparent hover:border-brand-gold/20 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center mb-4 group-hover:bg-brand-gold/20 transition-colors">
                  <Icon size={18} className="text-brand-gold" />
                </div>
                <h3 className="font-serif font-semibold text-brand-brown mb-2 text-sm">
                  {service.name}
                </h3>
                <p className="text-brand-brown/50 text-xs leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
