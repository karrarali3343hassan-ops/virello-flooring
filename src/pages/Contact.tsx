import ContactForm from '@/components/ContactForm';
import { MessageCircle, Clock, MapPin } from 'lucide-react';
import { whatsappLink } from '@/lib/utils';

export default function Contact() {
  return (
    <main className="pt-20">
      <section className="py-20 bg-brand-cream text-center">
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-4">
            Get In Touch
          </p>
          <h1 className="text-5xl font-serif font-semibold text-brand-brown mb-4">
            Let's Talk Floors
          </h1>
          <p className="text-brand-brown/60 leading-relaxed">
            Ready to start your project? Fill out the form below or message us directly on WhatsApp for the fastest response.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-semibold text-brand-brown mb-8">
                  Contact Information
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                      <MessageCircle size={18} className="text-brand-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-brand-brown mb-0.5">WhatsApp</p>
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-gold text-sm hover:underline"
                      >
                        +1 (780) 788-0985
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-brand-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-brand-brown mb-0.5">Location</p>
                      <p className="text-brand-brown/55 text-sm">Edmonton, Alberta, Canada</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                      <Clock size={18} className="text-brand-gold" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-brand-brown mb-0.5">Business Hours</p>
                      <p className="text-brand-brown/55 text-sm">Monday – Saturday</p>
                      <p className="text-brand-brown/55 text-sm">8:00 AM – 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-brand-cream border border-brand-gold/15">
                <p className="text-brand-brown font-semibold mb-2">Prefer a quick chat?</p>
                <p className="text-brand-brown/55 text-sm mb-5 leading-relaxed">
                  Message us on WhatsApp and we'll respond as soon as possible.
                </p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold text-white text-sm font-medium rounded-full hover:bg-brand-gold/90 transition-colors"
                >
                  <MessageCircle size={16} />
                  Open WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h2 className="text-2xl font-serif font-semibold text-brand-brown mb-8">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
