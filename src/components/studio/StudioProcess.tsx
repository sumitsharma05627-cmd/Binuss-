import React, { useState } from 'react';
import { Check, SlidersHorizontal } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Scope & Blueprint',
    duration: 'Day 1–2',
    description:
      'A short call or WhatsApp chat to clarify your services, audience, and exact goal—followed by a clear fixed quote.',
    deliverables: [
      'Page-by-page sitemap & user journey plan',
      'Fixed price & exact launch date confirmation',
      'Competitor & local Google keyword check'
    ]
  },
  {
    number: '02',
    title: 'Design & Engineering',
    duration: 'Day 3–10',
    description:
      'We build your responsive website, connect WhatsApp inquiry flows, optimize speed, and share a live preview link for review.',
    deliverables: [
      'Custom mobile-first UI crafted for your brand',
      'Live staging link to test on your own phone',
      'WhatsApp, click-to-call & inquiry form routing'
    ]
  },
  {
    number: '03',
    title: 'Launch & Local Growth',
    duration: 'Day 11–14',
    description:
      'We connect your domain, SSL, Google Search Console, and Maps profile—then hand over full ownership with launch support.',
    deliverables: [
      'Sub-second production deploy + SSL certificate',
      'Google Analytics, Search Console & Maps sync',
      '100% code & domain handover + 30-day support'
    ]
  }
];

const CLIENT_NOTES = [
  {
    quote:
      'Parents now find our Morar and Bada Gaon branches directly on Google and message us on WhatsApp in one tap. Admissions inquiries became much smoother.',
    name: 'Director, Georgians Academy',
    location: 'Morar, Gwalior'
  },
  {
    quote:
      'Patients immediately trust our clinic when they open the site. The bilingual English/Hindi layout and direct booking button saved hours of phone coordination.',
    name: 'Lead Physiotherapist, Yanshi Physiotherapy',
    location: 'M.H. Chauraha, Gwalior'
  },
  {
    quote:
      'Clean design, fast mobile loading, and transparent pricing from day one. Everything was delivered on schedule with zero technical headaches.',
    name: 'Founder, Tell Well English Institute',
    location: 'Gwalior, M.P.'
  }
];

export const StudioProcess: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [sliderPos, setSliderPos] = useState<number>(54);

  const selected = STEPS[activeStep];

  return (
    <section
      id="process"
      aria-label="How We Work and Before After Comparison"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 mb-3">
            Simple Process
          </p>
          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-950 dark:text-white text-balance">
            From first message to live website in three clear steps.
          </h2>
        </div>

        {/* Interactive Clickable 3-Step Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {STEPS.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(idx)}
                aria-pressed={isActive}
                className={`text-left rounded-2xl border p-6 transition-all cursor-pointer ${
                  isActive
                    ? 'border-emerald-600 dark:border-emerald-500 bg-white dark:bg-[#111722] ring-1 ring-emerald-600/20'
                    : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`font-display font-bold text-2xl tabular-nums ${
                      isActive
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {step.duration}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-slate-950 dark:text-white mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Deliverables Drawer */}
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] p-5 sm:p-6 mb-16">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Step {selected.number} Deliverables · {selected.title}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Click any step above to inspect
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {selected.deliverables.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl bg-white dark:bg-[#11151e] border border-slate-200/80 dark:border-white/10 p-3.5 text-sm text-slate-700 dark:text-slate-200"
              >
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Before vs. After Website Speed & Conversion Slider */}
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] p-6 sm:p-8 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 mb-1">
                Interactive Comparison
              </p>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-950 dark:text-white">
                Slide to compare a typical site vs. GWL WebLab
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Drag slider left or right</span>
            </div>
          </div>

          <div className="relative rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden select-none min-h-[240px] sm:min-h-[220px]">
            {/* RIGHT LAYER (After: GWL WebLab) */}
            <div className="p-6 sm:p-8 bg-slate-950 text-white min-h-[240px] sm:min-h-[220px] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  After · GWL WebLab Site
                </span>
                <span className="text-xs font-bold text-emerald-400 tabular-nums">
                  0.6s Load · 99/100 Speed
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 p-3.5">
                  <div className="text-base font-bold text-white">Sub-Second Mobile</div>
                  <div className="text-xs text-slate-300 mt-1">Zero layout jump, crisp touch UX</div>
                </div>
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 p-3.5">
                  <div className="text-base font-bold text-white">Google Maps #1 Pack</div>
                  <div className="text-xs text-slate-300 mt-1">Clean schema &amp; local SEO built in</div>
                </div>
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 p-3.5">
                  <div className="text-base font-bold text-white">1-Tap WhatsApp Leads</div>
                  <div className="text-xs text-slate-300 mt-1">Structured inquiries straight to phone</div>
                </div>
              </div>
            </div>

            {/* LEFT LAYER (Before: Typical Outdated Site) clipped by sliderPos */}
            <div
              className="absolute inset-0 p-6 sm:p-8 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col justify-between"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  Before · Typical Slow Website
                </span>
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                  4.8s Load · 42/100 Speed
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 p-3.5">
                  <div className="text-base font-bold text-slate-700 dark:text-slate-200">Slow Mobile Load</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">60%+ visitors bounce before opening</div>
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 p-3.5">
                  <div className="text-base font-bold text-slate-700 dark:text-slate-200">Invisible on Google</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Competitors capture local buyers first</div>
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 p-3.5">
                  <div className="text-base font-bold text-slate-700 dark:text-slate-200">Broken Contact Flow</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Hidden phone numbers &amp; lost leads</div>
                </div>
              </div>
            </div>

            {/* Vertical Divider Handle */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-emerald-500"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-emerald-600 text-white shadow-lg flex items-center justify-center text-xs font-bold border-2 border-white">
                ↔
              </div>
            </div>

            {/* Accessible Native Range Overlay */}
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Slide to compare before and after website performance"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
            />
          </div>
        </div>

        {/* Client Feedback Row */}
        <div className="pt-12 border-t border-slate-200/80 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-6">
            What Clients Say
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_NOTES.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] p-6"
              >
                <blockquote className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption>
                  <div className="text-sm font-semibold text-slate-950 dark:text-white">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {item.location}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
