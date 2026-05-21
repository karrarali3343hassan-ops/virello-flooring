import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Target, Users } from 'lucide-react';
import CTASection from '@/components/CTASection';

const values = [
  {
    icon: Heart,
    title: 'Passion for Craft',
    description: "We treat every floor like it's going in our own home. The details matter — because they always show.",
  },
  {
    icon: Target,
    title: 'Precision First',
    description: 'Every measurement, every cut, every plank placed with intention and absolute accuracy.',
  },
  {
    icon: Users,
    title: 'Client-Centered',
    description: 'Your vision drives every decision we make — from the first consultation to the final delivery.',
  },
];

export default function About() {
  return (
    <main className="pt-20">
      <section className="py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-4">
                About Virello
              </p>
              <h1 className="text-5xl md:text-6xl font-serif font-semibold text-brand-brown mb-6 leading-tight">
                Built on Craftsmanship.
                <br />
                Driven by Quality.
              </h1>
              <p className="text-brand-brown/60 leading-relaxed mb-5">
                Virello Flooring was founded with a simple belief: every space deserves floors that are beautiful, durable, and built to last. We bring together skilled craftsmanship, premium materials, and a genuine care for our clients to create results that truly elevate a room.
              </p>
              <p className="text-brand-brown/60 leading-relaxed mb-8">
                From the first consultation to the final walkthrough, we are committed to transparency, precision, and your complete satisfaction. That's the Virello promise.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold text-white font-medium rounded-full hover:bg-brand-gold/90 transition-all group hover:gap-3"
              >
                Work With Us
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="relative aspect-square max-w-lg mx-auto lg:mx-0 lg:ml-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-gold/15 to-brand-brown/10 border border-brand-gold/15 flex items-center justify-center">
                <div className="text-center space-y-1 px-8">
                  <p className="text-brand-brown/25 text-sm">Place your team or</p>
                  <p className="text-brand-brown/25 text-sm">showroom photo here</p>
                  <p className="text-brand-brown/20 text-xs mt-2">/public/about.jpg</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-brand-gold/20" />
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-2xl bg-brand-brown/10" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
              Our Values
            </p>
            <h2 className="text-4xl font-serif font-semibold text-brand-brown">
              What Guides Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="p-8 rounded-2xl border border-gray-100 hover:border-brand-gold/30 hover:shadow-md transition-all text-center group"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-gold/20 transition-colors">
                    <Icon size={22} className="text-brand-gold" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-brand-brown mb-3">
                    {value.title}
                  </h3>
                  <p className="text-brand-brown/55 text-sm leading-relaxed">
                    {value.description}
                  </p>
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
