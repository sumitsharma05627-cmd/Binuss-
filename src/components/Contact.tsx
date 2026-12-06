import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, MessageSquare, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ContactFormData } from '../types';
import { Success2D } from './2d/Success2D';
import { useSectionSequence } from '../context/ScrollSequenceContext';
import { useLanguage } from '../context/LanguageContext';
import { openWhatsAppDirect, getWhatsAppUrl } from '../utils/whatsapp';

interface ContactProps {
  initialService?: string;
  initialMessage?: string;
}

const SERVICE_OPTIONS = [
  'Website',
  'SEO & Google Search',
  'Google Ads & PPC',
  'Social Media Marketing',
  'Branding & Logo',
  'Lead Generation & CRM',
  'Creator Collaboration (Drop / UGC / Rev-Share)',
  'Creator Co-Launch & Digital Store Kit',
  'Launchpad Plan (₹5,000 – ₹14,999)',
  'Starter Plan (₹14,999)',
  'Business Plan (₹29,999)',
  'Growth Plan (₹54,999)',
  'Custom Enterprise Scope'
];

const BUDGET_RANGES = [
  '₹5,000 – ₹14,999',
  '₹15,000 – ₹29,999',
  '₹30,000 – ₹60,000',
  '₹60,000 – ₹1,20,000',
  '₹1,20,000+'
];

export const Contact: React.FC<ContactProps> = ({ initialService, initialMessage }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    serviceRequired: initialService || 'Website',
    budgetRange: '₹14,999 – ₹29,999',
    message: initialMessage || ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedWhatsAppMessage, setSubmittedWhatsAppMessage] = useState('');
  const { ref, stage } = useSectionSequence('contact');
  const { t } = useLanguage();

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, serviceRequired: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (initialMessage) {
      setFormData(prev => ({ ...prev, message: initialMessage }));
    }
  }, [initialMessage]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Flexible, user-friendly validation:
    // Requires name, and at least some contact information or message
    if (!formData.name.trim()) {
      setErrorMessage(t.contact.validationError || 'Please provide your full name.');
      return;
    }

    if (!formData.phone.trim() && !formData.email.trim() && !formData.message.trim()) {
      setErrorMessage(t.contact.validationError || 'Please provide your phone/WhatsApp number, email, or a short message so we can reach you.');
      return;
    }

    setIsSubmitting(true);

    // Build comprehensive, professional WhatsApp message
    const lines = [
      '🚀 *NEW PROJECT INQUIRY — GWL WEBLAB*',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '👋 *Namaste & Hello GWL WebLab Team,*',
      '',
      `I would like to discuss a digital project for *${formData.businessName.trim() || formData.name.trim() || 'my business'}*.`,
      '',
      '📋 *CLIENT & PROJECT OVERVIEW:*',
      `• *Client Name:* ${formData.name.trim()}`,
      formData.businessName.trim() ? `• *Business / Brand:* ${formData.businessName.trim()}` : null,
      formData.phone.trim() ? `• *Phone / WhatsApp:* ${formData.phone.trim()}` : null,
      formData.email.trim() ? `• *Email Address:* ${formData.email.trim()}` : null,
      `• *Service Required:* ${formData.serviceRequired || 'High-Performance Website'}`,
      `• *Budget Range:* ${formData.budgetRange || 'Flexible'}`,
      formData.message.trim() ? `\n💬 *Project Scope & Requirements:*\n"${formData.message.trim()}"` : null,
      '',
      '⚡ *NEXT STEPS:*',
      'Please review my brief and let me know the recommended architecture, turnaround timeline, and quote.',
      '',
      'Looking forward to connecting! 🚀',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'
    ].filter(Boolean);

    const formattedMessage = lines.join('\n');
    setSubmittedWhatsAppMessage(formattedMessage);

    // Direct user to WhatsApp with the beautifully formatted message
    openWhatsAppDirect(formattedMessage);

    // Complete UI state smoothly
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmittedWhatsAppMessage('');
    setFormData({
      name: '',
      businessName: '',
      email: '',
      phone: '',
      serviceRequired: 'Website',
      budgetRange: '₹14,999 – ₹29,999',
      message: ''
    });
  };

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="contact"
      aria-label="Contact GWL Weblab"
      className="relative py-16 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Heading & Context with Synchronized Sequence */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={stage >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full theme-badge text-xs font-semibold uppercase tracking-widest mb-4"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{t.contact.badge}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={stage >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4"
            >
              {t.contact.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={stage >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-neutral-300 text-base sm:text-lg mb-8 leading-relaxed"
            >
              {t.contact.subtitle}
            </motion.p>

            {/* Quick Contact Information Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={stage >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-2xl p-4 sm:p-6 border border-white/10 space-y-4 mb-6"
            >
              <div className="flex items-center gap-3 text-sm text-neutral-300">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400">Direct Inquiries</div>
                  <a href="mailto:gwaliorweblabs@gmail.com" className="text-white hover:text-emerald-400 transition-colors font-medium">
                    gwaliorweblabs@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-neutral-300">
                <div className="p-2 rounded-lg bg-[#25D366]/15 text-[#25D366]">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400">WhatsApp / Direct Call</div>
                  <a
                    href="https://wa.me/917587939722?text=Hello%20GWL%20Weblab%2C%20I%20would%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-emerald-400 transition-colors font-medium inline-flex items-center gap-1.5"
                  >
                    <span>+91 75879 39722</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#25D366]/20 text-[#25D366] font-mono font-semibold">Active</span>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-neutral-300">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400">Response Protocol</div>
                  <div className="text-white font-medium">Within 24 Business Hours</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-neutral-300">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400">Consultation Strategy</div>
                  <div className="text-white font-medium">Zero-Obligation Growth Diagnostic</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Contact Form or 3D Confirmation Animation */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={stage >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-2xl p-4 sm:p-10 border border-white/10 relative overflow-hidden">
              {isSubmitted ? (
                <div className="text-center py-6 sm:py-8 animate-in fade-in zoom-in-95 duration-300">
                  {/* Polished 2D Confirmation Animation */}
                  <div className="mb-4">
                    <Success2D />
                  </div>

                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold mb-3 shadow-md shadow-emerald-950/40">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Inquiry Directed to WhatsApp</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                    {t.contact.thankYou}, {formData.name || 'there'}!
                  </h3>

                  <p className="text-neutral-300 text-sm sm:text-base max-w-lg mx-auto mb-4 leading-relaxed">
                    Your project brief has been formatted and directed straight to our WhatsApp line (<strong className="text-emerald-400">+91 75879 39722</strong>). If WhatsApp did not open automatically, click the button below to connect instantly.
                  </p>

                  {/* Formatted WhatsApp message preview */}
                  {submittedWhatsAppMessage && (
                    <div className="mb-6 p-4 rounded-2xl bg-black/60 border border-emerald-500/25 text-left max-w-lg mx-auto shadow-inner">
                      <div className="text-[11px] font-mono uppercase text-emerald-400 font-bold mb-2 flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Prepared WhatsApp Transmission</span>
                      </div>
                      <pre className="text-xs text-neutral-200 font-sans whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto bg-black/40 p-3 rounded-xl border border-white/5">
                        {submittedWhatsAppMessage}
                      </pre>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
                    <a
                      href={getWhatsAppUrl(submittedWhatsAppMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-950/60 transition-all active:scale-95 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 fill-black" />
                      <span>Chat on WhatsApp (+91 75879 39722)</span>
                    </a>
                    <button
                      onClick={handleReset}
                      className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full text-xs font-semibold text-neutral-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                    >
                      {t.contact.submitAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-200 font-medium">
                      ⚠️ {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-neutral-300 mb-1.5">
                        {t.contact.nameLabel} <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all"
                      />
                    </div>

                    {/* Business Name (Optional) */}
                    <div>
                      <label htmlFor="contact-business" className="block text-xs font-semibold text-neutral-300 mb-1.5 flex items-center justify-between">
                        <span>{t.contact.businessLabel}</span>
                        <span className="text-[11px] text-neutral-500 font-normal">Optional</span>
                      </label>
                      <input
                        type="text"
                        id="contact-business"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleChange}
                        placeholder={t.contact.businessPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone / WhatsApp */}
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-neutral-300 mb-1.5 flex items-center justify-between">
                        <span>{t.contact.phoneLabel}</span>
                        <span className="text-[11px] text-emerald-400 font-mono font-medium">WhatsApp Line</span>
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.contact.phonePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-neutral-300 mb-1.5 flex items-center justify-between">
                        <span>{t.contact.emailLabel}</span>
                        <span className="text-[11px] text-neutral-500 font-normal">Optional</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t.contact.emailPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Service Required */}
                    <div>
                      <label htmlFor="contact-service" className="block text-xs font-semibold text-neutral-300 mb-1.5">
                        {t.contact.serviceLabel}
                      </label>
                      <select
                        id="contact-service"
                        name="serviceRequired"
                        value={formData.serviceRequired}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#0a0f1d] border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all cursor-pointer"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label htmlFor="contact-budget" className="block text-xs font-semibold text-neutral-300 mb-1.5">
                        {t.contact.budgetLabel}
                      </label>
                      <select
                        id="contact-budget"
                        name="budgetRange"
                        value={formData.budgetRange}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#0a0f1d] border border-white/10 text-white text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all cursor-pointer"
                      >
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="contact-submit-btn"
                    disabled={isSubmitting}
                    className="w-full min-h-[52px] flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold theme-btn-primary transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-emerald-950/40 hover:scale-[1.01] active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin"></span>
                        {t.contact.submitting}
                      </span>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4 fill-current" />
                        <span>{t.contact.submitBtn}</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
