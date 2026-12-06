import React, { useState, useEffect } from 'react';
import { ChevronDown, Phone, Mail, MessageCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { openWhatsAppDirect, getWhatsAppUrl } from '../../utils/whatsapp';

interface StudioContactFaqProps {
  initialService?: string;
}

const FAQS = [
  {
    q: 'How quickly can my website go live?',
    a: 'Single-page Launchpad sites launch in 3–5 business days, Starter websites in 7–10 days, and Business lead-generation websites in 12–16 days.'
  },
  {
    q: 'What do I need to share to get started?',
    a: 'Just your business name, list of services, phone/WhatsApp number, and any photos or logo you already have. We help write clear copy and organize the layout.'
  },
  {
    q: 'Do I own my domain and website completely?',
    a: 'Yes. You keep 100% ownership of your domain, code, and content with zero lock-in.'
  },
  {
    q: 'Can you redesign my existing slow website?',
    a: 'Yes. We rebuild slow or outdated websites for fast mobile loading and better Google rankings without losing your existing search links.'
  },
  {
    q: 'What happens after I submit the form?',
    a: 'We reply on WhatsApp or phone within 2–4 business hours with a clear plan, fixed price, and timeline—with zero obligation.'
  }
];

const SERVICE_OPTIONS = [
  'Starter Plan (₹14,999)',
  'Business Plan (₹29,999)',
  'Growth Plan (₹54,999)',
  'Launchpad / Custom Scope',
  'Custom Websites & Web Apps',
  'Local SEO & Google Maps',
  'WhatsApp & Lead Automation'
];

export const StudioContactFaq: React.FC<StudioContactFaqProps> = ({ initialService }) => {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || 'Business Plan (₹29,999)');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    setError('');
    setSubmitted(true);

    const msg = `Hi GWL WebLab, I'm ${cleanName} (${cleanPhone}).\nInterested in: ${service}${
      brief.trim() ? `\nProject details: ${brief.trim()}` : ''
    }`;
    openWhatsAppDirect(msg);
  };

  return (
    <section
      id="contact"
      aria-label="FAQ and Project Inquiry"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: FAQ + Direct Contact */}
          <div id="faq" className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 mb-3">
              Questions &amp; Direct Contact
            </p>
            <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-950 dark:text-white text-balance mb-8">
              Quick answers before we start.
            </h2>

            <div className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10 mb-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Direct Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={getWhatsAppUrl('Hi GWL WebLab, I would like to discuss a website project.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] hover:border-emerald-500/60 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">WhatsApp</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">Instant reply</div>
                </div>
              </a>

              <a
                href="tel:+917587939722"
                className="flex items-center gap-2.5 p-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] hover:border-emerald-500/60 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">Call Us</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">+91 75879 39722</div>
                </div>
              </a>

              <a
                href="mailto:gwaliorweblabs@gmail.com"
                className="flex items-center gap-2.5 p-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] hover:border-emerald-500/60 transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">Email</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">gwaliorweblabs@gmail.com</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Clean 4-Field Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] p-6 sm:p-8">
              <h3 className="font-display font-bold text-2xl text-slate-950 dark:text-white mb-1.5">
                Start your project
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                Tell us briefly what you need. We respond within 2–4 business hours.
              </p>

              {submitted ? (
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-500/10 p-6 text-center">
                  <CheckCircle2 className="w-9 h-9 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
                  <h4 className="font-display font-bold text-lg text-slate-950 dark:text-white mb-1">
                    Inquiry ready on WhatsApp
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
                    Thanks, {name}. If WhatsApp didn&apos;t open automatically, click below to send your details.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openWhatsAppDirect(
                          `Hi GWL WebLab, I'm ${name} (${phone}). Interested in: ${service}. ${brief}`
                        )
                      }
                      className="min-h-[44px] px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
                    >
                      Open WhatsApp Chat
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setBrief('');
                      }}
                      className="min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-300 dark:border-white/15 text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      required
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0b0f17] text-sm text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      required
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0b0f17] text-sm text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      What do you need?
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0b0f17] text-sm text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
                    >
                      {!SERVICE_OPTIONS.includes(service) && (
                        <option value={service}>{service}</option>
                      )}
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Brief about your business (optional)
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={3}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="e.g. Coaching institute in Gwalior needing a new website + WhatsApp admissions..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0b0f17] text-sm text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
                  >
                    <span>Send Project Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
