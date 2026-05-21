import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { whatsappLink } from '@/lib/utils';

const woodTones = [
  '#8B5E3C', '#C4913A', '#6B3F1F', '#A0724A',
  '#D4A55A', '#5C3420', '#B07840', '#7A4828',
  '#C8894E', '#3B2010', '#9B6535', '#BF8040',
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-brand-cream flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 opacity-[0.04]">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-brand-brown"
            style={{
              height: '1px',
              width: '120%',
              top: `${(i + 1) * 6.25}%`,
              left: '-10%',
              transform: `rotate(${i % 2 === 0 ? 0.4 : -0.4}deg)`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-gold/10 rounded-full">
              <span className="w-2 h-2 rounded-full bg-brand-gold" />
              <span className="text-brand-gold text-xs font-medium tracking-widest uppercase">
                Premium Flooring Solutions
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-serif font-semibold text-brand-brown leading-[1.1]">
              Crafted Floors.
              <br />
              <span className="relative inline-block">
                Elevated
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-gold" />
              </span>{' '}
              Spaces.
            </h1>

            <p className="text-lg text-brand-brown/60 max-w-md leading-relaxed">
              Professional flooring solutions for homes and businesses. From installation to restoration — Virello delivers quality that lasts a lifetime.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold text-white font-medium rounded-full hover:bg-brand-gold/90 transition-all hover:gap-3 group"
              >
                <MessageCircle size={18} />
                Get a Free Quote
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-4 border border-brand-brown/30 text-brand-brown font-medium rounded-full hover:border-brand-gold hover:text-brand-gold transition-all"
              >
                Explore Services
              </Link>
            </div>

            <div className="flex gap-10 pt-2">
              <div>
                <p className="text-3xl font-serif font-semibold text-brand-brown">10+</p>
                <p className="text-xs text-brand-brown/50 mt-0.5 tracking-wide">Years Experience</p>
              </div>
              <div className="w-px bg-brand-brown/10" />
              <div>
                <p className="text-3xl font-serif font-semibold text-brand-brown">500+</p>
                <p className="text-xs text-brand-brown/50 mt-0.5 tracking-wide">Projects Completed</p>
              </div>
              <div className="w-px bg-brand-brown/10" />
              <div>
                <p className="text-3xl font-serif font-semibold text-brand-brown">100%</p>
                <p className="text-xs text-brand-brown/50 mt-0.5 tracking-wide">Satisfaction Rate</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex justify-end">
            <div className="relative">
              <div className="grid grid-cols-3 gap-2 w-[380px]">
                {woodTones.map((color, i) => (
                  <div
                    key={i}
                    className="rounded-xl transition-transform hover:scale-105"
                    style={{
                      backgroundColor: color,
                      height: i % 4 === 0 ? '160px' : i % 3 === 0 ? '100px' : '130px',
                      opacity: 0.85 + (i % 3) * 0.05,
                    }}
                  />
                ))}
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-gray-100">
                <p className="text-brand-brown font-semibold text-sm">Free Consultation</p>
                <p className="text-brand-gold text-xs mt-0.5">Book yours today →</p>
              </div>

              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-brand-gold/20" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-brand-brown/30">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}
