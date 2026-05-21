import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'What types of flooring do you install?',
    answer: 'We install hardwood, engineered hardwood, luxury vinyl plank (LVP), laminate, and more. Our team is experienced with all major flooring materials and installation methods.',
  },
  {
    question: 'How long does a typical flooring installation take?',
    answer: "Most residential installations are completed within 1–3 days depending on the size and complexity of the project. We'll give you a clear timeline during your free consultation.",
  },
  {
    question: 'Do you offer free estimates?',
    answer: "Yes — we offer free, no-obligation quotes. Just message us on WhatsApp or fill out our contact form and we'll schedule a time to assess your space.",
  },
  {
    question: 'Can you repair existing flooring instead of replacing it?',
    answer: "Often, yes. Many floors can be repaired — saving you money. We'll honestly assess your flooring and recommend the most cost-effective solution, whether that's a spot repair, refinishing, or full replacement.",
  },
  {
    question: 'Do you handle subfloor preparation and repair?',
    answer: 'Absolutely. A solid subfloor is essential for any lasting floor. We handle all subfloor leveling, moisture barrier installation, and structural repairs before laying new flooring.',
  },
  {
    question: 'How do I maintain my new floors after installation?',
    answer: "We provide personalized care instructions based on your specific flooring type. We also offer ongoing maintenance services to keep your floors looking their best for years to come.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-brand-gold text-xs font-medium tracking-widest uppercase mb-3">
            FAQ
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-brand-brown">
            Common Questions
          </h2>
          <p className="mt-4 text-brand-brown/55 leading-relaxed">
            Everything you need to know before your flooring project begins.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-100 rounded-2xl overflow-hidden hover:border-brand-gold/20 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span
                  className={`font-medium text-sm md:text-base pr-4 leading-snug transition-colors ${
                    openIndex === index ? 'text-brand-gold' : 'text-brand-brown'
                  }`}
                >
                  {faq.question}
                </span>
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-brand-gold/10 flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus size={14} className="text-brand-gold" />
                  ) : (
                    <Plus size={14} className="text-brand-gold" />
                  )}
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-brand-brown/60 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
