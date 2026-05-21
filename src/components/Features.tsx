import { Shield, Star, Clock, Wrench } from 'lucide-react';

const features = [
  {
    icon: Wrench,
    title: 'Expert Craftsmanship',
    description: 'Our skilled team brings years of hands-on expertise to every project, ensuring flawless results that stand the test of time.',
  },
  {
    icon: Star,
    title: 'Premium Materials',
    description: 'We source only the finest hardwood, vinyl, and laminate from trusted suppliers — quality you can see and feel underfoot.',
  },
  {
    icon: Clock,
    title: 'Seamless Process',
    description: 'From the first consultation to the final walkthrough, we handle every detail so your experience is effortless.',
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'We stand behind every project we complete. Your complete satisfaction is our commitment and our promise.',
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
            Why Choose Us
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-brand-brown">
            The Virello Difference
          </h2>
          <p className="mt-4 text-brand-brown/55 max-w-xl mx-auto leading-relaxed">
            We combine traditional craftsmanship with modern technique to deliver flooring solutions that truly exceed expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group p-8 rounded-2xl border border-gray-100 hover:border-brand-gold/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-6 group-hover:bg-brand-gold/20 transition-colors">
                  <Icon size={22} className="text-brand-gold" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-brand-brown mb-3">
                  {feature.title}
                </h3>
                <p className="text-brand-brown/55 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
