import React, { useState, useMemo } from 'react';
import { Check, ArrowRight, Calculator } from 'lucide-react';

interface StudioPricingProps {
  onSelectPlan: (planLabel: string) => void;
}

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: '₹14,999',
    period: 'one-time setup',
    turnaround: '7–10 business days',
    summary: 'For local businesses, clinics & professionals launching a crisp online presence.',
    featured: false,
    features: [
      'Custom responsive website (up to 5 pages)',
      'Direct WhatsApp & click-to-call buttons',
      'Google Maps & basic on-page SEO setup',
      'Contact form with instant alerts',
      'Cloud hosting setup & free SSL security'
    ],
    cta: 'Choose Starter'
  },
  {
    id: 'business',
    name: 'Business',
    price: '₹29,999',
    period: 'one-time setup',
    turnaround: '12–16 business days',
    summary: 'For growing institutes, clinics & service brands generating consistent inbound leads.',
    featured: true,
    features: [
      'Custom high-conversion website (up to 10 pages)',
      'Full local SEO & Google Business Profile setup',
      'High-converting inquiry & booking flows',
      'Google Analytics 4 & Search Console setup',
      '30-day post-launch support & speed tuning'
    ],
    cta: 'Choose Business'
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '₹54,999',
    period: 'growth partnership',
    turnaround: '20–25 business days',
    summary: 'For established brands scaling through multi-page web apps, ads, and automation.',
    featured: false,
    features: [
      'Custom multi-page web app or client portal',
      'Full-funnel SEO + Google Ads campaign setup',
      'CRM & automated WhatsApp lead qualification',
      'Monthly social media & brand content playbook',
      'Dedicated strategist with bi-weekly reviews'
    ],
    cta: 'Choose Growth'
  }
];

const ADDONS = [
  { id: 'seo', label: 'Local SEO & Google Maps Setup', price: 6000, days: 2 },
  { id: 'whatsapp', label: 'WhatsApp Lead & Inquiry Funnel', price: 3500, days: 1 },
  { id: 'booking', label: 'Appointment / Admission Booking Form', price: 4500, days: 2 },
  { id: 'bilingual', label: 'Bilingual English / Hindi Mode', price: 4000, days: 2 },
  { id: 'ads', label: 'Google Search Ads Campaign Setup', price: 8500, days: 2 },
  { id: 'brand', label: 'Brand Polish & Visual Identity Kit', price: 5000, days: 2 }
];

const PAGE_SCOPES = [
  { id: 'single', label: '1-Page Launchpad', basePrice: 6500, days: 4 },
  { id: 'standard', label: '3–5 Pages Website', basePrice: 14999, days: 8 },
  { id: 'business', label: '6–10 Pages Website', basePrice: 24999, days: 13 },
  { id: 'webapp', label: 'Custom Web App / Portal', basePrice: 39999, days: 20 }
];

export const StudioPricing: React.FC<StudioPricingProps> = ({ onSelectPlan }) => {
  const [mode, setMode] = useState<'plans' | 'estimator'>('plans');
  const [pageScopeId, setPageScopeId] = useState<string>('standard');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['seo', 'whatsapp']);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const scope = PAGE_SCOPES.find((s) => s.id === pageScopeId) || PAGE_SCOPES[1];
    const addonsList = ADDONS.filter((a) => selectedAddons.includes(a.id));
    const totalPrice = scope.basePrice + addonsList.reduce((acc, a) => acc + a.price, 0);
    const totalDays = scope.days + addonsList.reduce((acc, a) => acc + a.days, 0);
    const recommended =
      totalPrice <= 15500
        ? 'Starter'
        : totalPrice <= 33000
          ? 'Business'
          : 'Growth';
    return {
      scope,
      addonsList,
      totalPrice,
      totalDays,
      recommended
    };
  }, [pageScopeId, selectedAddons]);

  return (
    <section
      id="plans"
      aria-label="Transparent Pricing and Cost Estimator"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 mb-3">
              Transparent Pricing
            </p>
            <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-950 dark:text-white text-balance">
              Clear packages or build your own instant estimate.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Pricing mode"
            className="inline-flex p-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'plans'}
              onClick={() => setMode('plans')}
              className={`min-h-[38px] px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'plans'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Fixed Packages
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'estimator'}
              onClick={() => setMode('estimator')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'estimator'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Cost Estimator</span>
            </button>
          </div>
        </div>

        {mode === 'plans' ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl p-6 sm:p-8 border transition-all duration-200 hover:-translate-y-0.5 ${
                    plan.featured
                      ? 'border-emerald-600 dark:border-emerald-500 bg-white dark:bg-[#111722] ring-1 ring-emerald-600/20'
                      : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 dark:text-white tabular-nums">
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {plan.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mb-4">
                      Delivery: {plan.turnaround}
                    </p>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                      {plan.summary}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                        >
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(`${plan.name} Plan (${plan.price})`)}
                    className={`min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      plan.featured
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-slate-950 dark:text-white">
                  Want to mix &amp; match exact features or start from ₹5,000?
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  Use our interactive estimator to calculate your exact scope and delivery days in seconds.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMode('estimator')}
                className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-sm font-semibold text-slate-900 dark:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Open Estimator</span>
              </button>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Interactive Configurator */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] p-6 sm:p-8 space-y-7">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  1. Choose Website Size
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PAGE_SCOPES.map((sc) => {
                    const active = pageScopeId === sc.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setPageScopeId(sc.id)}
                        className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-500/10 text-slate-950 dark:text-white'
                            : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="text-sm font-semibold">{sc.label}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                          Base ₹{sc.basePrice.toLocaleString('en-IN')} · ~{sc.days} days
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  2. Toggle Growth Features
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        aria-pressed={active}
                        className={`flex items-start gap-2.5 text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-500/10 text-slate-950 dark:text-white'
                            : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                            active
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-slate-300 dark:border-white/25'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium leading-snug">{addon.label}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                            +₹{addon.price.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Quote Summary */}
            <div className="lg:col-span-5 rounded-2xl border border-emerald-600/60 dark:border-emerald-500/50 bg-white dark:bg-[#111722] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                Live Custom Estimate
              </p>
              <div className="font-display font-extrabold text-4xl text-slate-950 dark:text-white tabular-nums mb-1">
                ₹{estimate.totalPrice.toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Estimated delivery: ~{estimate.totalDays} business days · Closest tier: {estimate.recommended}
              </p>

              <div className="space-y-2.5 py-4 border-y border-slate-200 dark:border-white/10 mb-6 text-sm">
                <div className="flex items-center justify-between text-slate-800 dark:text-slate-200">
                  <span>{estimate.scope.label}</span>
                  <span className="font-semibold tabular-nums">
                    ₹{estimate.scope.basePrice.toLocaleString('en-IN')}
                  </span>
                </div>
                {estimate.addonsList.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between text-slate-600 dark:text-slate-300"
                  >
                    <span className="truncate pr-3">{a.label}</span>
                    <span className="tabular-nums shrink-0">
                      +₹{a.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectPlan(
                    `Custom Scope: ${estimate.scope.label} (~₹${estimate.totalPrice.toLocaleString('en-IN')})`
                  )
                }
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Lock This Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
