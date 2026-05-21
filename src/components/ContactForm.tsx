import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { whatsappLink } from '@/lib/utils';
import { CheckCircle, MessageCircle } from 'lucide-react';

const serviceOptions = [
  'Installation', 'Repair', 'Replacement', 'Refinishing',
  'Restoration', 'Maintenance', 'Subfloor Work',
  'Hardwood', 'Vinyl', 'Laminate', 'Other',
];

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', service: '', message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const { error: err } = await supabase.from('contacts').insert([{
        name: form.name,
        email: form.email || null,
        phone: form.phone || null,
        service: form.service || null,
        message: form.message,
      }]);

      if (err) throw err;
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try contacting us on WhatsApp directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12 space-y-5">
        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto">
          <CheckCircle className="text-green-500" size={30} />
        </div>
        <h3 className="text-xl font-serif font-semibold text-brand-brown">Message Received!</h3>
        <p className="text-brand-brown/55 text-sm max-w-xs mx-auto">
          We'll be in touch shortly. For a faster response, continue on WhatsApp.
        </p>
        <a
          href={whatsappLink(
            `Hi! I just submitted a form on your website. My name is ${form.name}${form.service ? ` and I'm interested in ${form.service}` : ''}. ${form.message}`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold text-white text-sm font-medium rounded-full hover:bg-brand-gold/90 transition-all"
        >
          <MessageCircle size={16} />
          Continue on WhatsApp
        </a>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-gray-200 text-brand-brown placeholder-brand-brown/30 text-sm focus:outline-none focus:border-brand-gold transition-colors bg-white';
  const labelClass =
    'block text-xs font-medium text-brand-brown/60 mb-2 uppercase tracking-wide';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input
            type="text" name="name" value={form.name} onChange={handleChange}
            required placeholder="John Smith" className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Phone Number</label>
          <input
            type="tel" name="phone" value={form.phone} onChange={handleChange}
            placeholder="+1 (780) 000-0000" className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Email Address</label>
        <input
          type="email" name="email" value={form.email} onChange={handleChange}
          placeholder="john@example.com" className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Service Needed</label>
        <select name="service" value={form.service} onChange={handleChange} className={inputClass}>
          <option value="">Select a service...</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Message *</label>
        <textarea
          name="message" value={form.message} onChange={handleChange}
          required rows={5}
          placeholder="Tell us about your project — room size, current flooring, and what you're looking for..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-4 bg-brand-gold text-white font-medium rounded-xl hover:bg-brand-gold/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
