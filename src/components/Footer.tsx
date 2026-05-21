import { Link } from 'react-router-dom';
import { MessageCircle, Instagram, Facebook } from 'lucide-react';
import { whatsappLink } from '@/lib/utils';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-cream border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link to="/">
              <img src="/logo.png" alt="Virello Flooring" className="h-14 w-auto mb-5" />
            </Link>
            <p className="text-brand-brown/55 text-sm max-w-xs leading-relaxed">
              Premium flooring solutions crafted with precision and care. Serving homes and businesses across Edmonton.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-white transition-all"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-brand-brown font-semibold text-xs uppercase tracking-widest mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-brand-brown/55 text-sm hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-brand-brown font-semibold text-xs uppercase tracking-widest mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-brown/55 text-sm hover:text-brand-gold transition-colors"
                >
                  +1 (780) 788-0985
                </a>
              </li>
              <li>
                <p className="text-brand-brown/55 text-sm">Edmonton, Alberta</p>
              </li>
              <li>
                <p className="text-brand-brown/55 text-sm">Mon – Sat: 8am – 6pm</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-brand-brown/35 text-xs">
            © {year} Virello Flooring. All rights reserved.
          </p>
          <p className="text-brand-brown/35 text-xs">
            Crafted with precision. Built to last.
          </p>
        </div>
      </div>
    </footer>
  );
}
