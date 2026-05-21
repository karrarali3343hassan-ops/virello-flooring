import {
  Hammer, Wrench, RefreshCw, Sparkles, RotateCcw,
  Settings, Layers, Trees, Square, AlignJustify,
} from 'lucide-react';
import CTASection from '@/components/CTASection';

const services = [
  {
    icon: Hammer,
    name: 'Installation',
    description: 'Expert installation of all flooring types. We prepare the space, lay the floor with precision, and clean up completely — leaving you with a flawless finish.',
    details: ['Hardwood & engineered wood', 'Vinyl & LVP', 'Laminate', 'Floating & glue-down methods'],
  },
  {
    icon: Wrench,
    name: 'Repair',
    description: "From squeaky boards to deep scratches, we diagnose and fix flooring issues efficiently, matching your existing floor as closely as possible.",
    details: ['Squeaky floor repair', 'Scratch & gap filling', 'Board replacement', 'Water damage repair'],
  },
  {
    icon: RefreshCw,
    name: 'Replacement',
    description: "When repair isn't the answer, we provide full or partial floor replacements with minimal disruption to your daily life.",
    details: ['Full room replacement', 'Partial section matching', 'Old floor removal', 'Disposal included'],
  },
  {
    icon: Sparkles,
    name: 'Refinishing',
    description: 'Give your hardwood floors a new lease on life. We sand down the surface and apply fresh stain and finish to restore their original beauty.',
    details: ['Sanding & smoothing', 'Stain color matching', 'Finish application', 'Low-dust process'],
  },
  {
    icon: RotateCcw,
    name: 'Restoration',
    description: "For floors that have seen better days, our restoration service addresses structural issues and cosmetic damage to bring them back to their former glory.",
    details: ['Deep cleaning & treatment', 'Structural repair', 'Color restoration', 'Protective sealing'],
  },
  {
    icon: Settings,
    name: 'Maintenance',
    description: 'Protect your investment with regular maintenance. We offer cleaning, buffing, recoating, and seasonal care packages.',
    details: ['Professional cleaning', 'Buffing & polishing', 'Recoating', 'Seasonal care plans'],
  },
  {
    icon: Layers,
    name: 'Subfloor Work',
    description: 'A great floor starts with a solid foundation. We assess, repair, and level subfloors to ensure your flooring performs and looks its best.',
    details: ['Subfloor leveling', 'Moisture barrier', 'Plywood installation', 'Concrete prep'],
  },
  {
    icon: Trees,
    name: 'Hardwood',
    description: 'Classic, timeless, and durable. We install and finish solid and engineered hardwood in a wide range of species, widths, and stains.',
    details: ['Solid hardwood', 'Engineered hardwood', 'Wide plank options', 'Custom staining'],
  },
  {
    icon: Square,
    name: 'Vinyl',
    description: 'Modern vinyl flooring offers the look of wood or stone with superior durability and water resistance — perfect for kitchens, bathrooms, and basements.',
    details: ['Luxury vinyl plank (LVP)', 'Waterproof options', 'Sheet vinyl', 'Commercial grade'],
  },
  {
    icon: AlignJustify,
    name: 'Laminate',
    description: 'Affordable, stylish, and easy to maintain. Laminate flooring from Virello delivers a high-end look without the high-end price tag.',
    details: ['AC3 & AC4 grades', 'Wood & stone looks', 'Click-lock installation', 'Underlayment included'],
  },
];

export default function ServicesPage() {
  return (
    <main className="pt-20">
      <section className="py-24 bg-brand-cream text-center">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-4">
            Services
          </p>
          <h1 className="text-5xl md:text-6xl font-serif font-semibold text-brand-brown mb-6">
            Everything Flooring
          </h1>
          <p className="text-brand-brown/60 text-lg leading-relaxed">
            From a single room repair to a full commercial installation — Virello has you covered with expert skill and premium materials.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.name}
                  className="p-8 rounded-2xl border border-gray-100 hover:border-brand-gold/30 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-gold/20 transition-colors">
                      <Icon size={22} className="text-brand-gold" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-semibold text-brand-brown mb-3">
                        {service.name}
                      </h3>
                      <p className="text-brand-brown/60 text-sm leading-relaxed mb-5">
                        {service.description}
                      </p>
                      <ul className="space-y-1.5">
                        {service.details.map((detail) => (
                          <li key={detail} className="flex items-center gap-2 text-xs text-brand-brown/45">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
