import { MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { whatsappLink } from '@/lib/utils';

export default function CTASection() {
  return (
    <section className="py-24 bg-brand-brown relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-brand-gold/10 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-brand-gold/5 translate-x-1/3 translate-y-1/3" />
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/[0.04]"
            style={{ height: '1px', width: '100%', top: `${(i + 1) * 12.5}%` }}
          />
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-6">
          Let's Get Started
        </p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-white mb-6 leading-tight">
          Ready to Transform Your Space?
        </h2>
        <p className="text-white/55 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Contact us today for a free consultation and quote. We'll find the perfect flooring solution for your home or business.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-gold text-white font-medium rounded-full hover:bg-brand-gold/90 transition-all"
          >
            <MessageCircle size={20} />
            Message Us on WhatsApp
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-medium rounded-full hover:bg-white/10 transition-all"
          >
            Send a Message
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
