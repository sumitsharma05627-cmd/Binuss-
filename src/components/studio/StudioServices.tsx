import React from 'react';
import { ArrowUpRight, Globe, Search, MessageSquare, TrendingUp } from 'lucide-react';

interface StudioServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const CAPABILITIES = [
  {
    number: '01.',
    title: 'Custom Websites & Web Apps',
    description:
      'Clean, fast-loading websites engineered around your brand and mobile visitors—with zero template bloat.',
    deliverables: [
      'Sub-second mobile & desktop speed',
      'Clear structure built to turn visits into calls',
      'Full domain, SSL, and cloud hosting setup'
    ],
    icon: Globe,
    actionLabel: 'Request Website'
  },
  {
    number: '02.',
    title: 'Local SEO & Google Maps',
    description:
      'Show up first when local buyers search for your services on Google Search and Google Maps.',
    deliverables: [
      'Google Business Profile optimization',
      'Technical schema & keyword architecture',
      'Google Analytics & Search Console tracking'
    ],
    icon: Search,
    actionLabel: 'Improve Rankings'
  },
  {
    number: '03.',
    title: 'WhatsApp & Lead Automation',
    description:
      'Remove contact friction so prospects can reach your team in one tap with structured inquiry details.',
    deliverables: [
      '1-click WhatsApp & call conversion routing',
      'Smart inquiry forms & booking flows',
      'Google Ads landing pages ready for traffic'
    ],
    icon: MessageSquare,
    actionLabel: 'Setup Lead Funnel'
  },
  {
    number: '04.',
    title: 'Google Ads & Brand Growth',
    description:
      'Targeted search ads, clean visual branding, and social content systems built to bring steady local demand.',
    deliverables: [
      'High-intent Google Search & local ad campaigns',
      'Brand identity, logo polish & visual guidelines',
      'Monthly conversion tracking & ROI reports'
    ],
    icon: TrendingUp,
    actionLabel: 'Start Growth Campaign'
  }
];

export const StudioServices: React.FC<StudioServicesProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      aria-label="Core Services"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 mb-3">
            What We Build
          </p>
          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-950 dark:text-white text-balance mb-3">
            Everything you need to grow online—without agency bloat.
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Four focused capabilities that work together as one clear system for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] p-6 sm:p-8 transition-colors hover:border-emerald-500/50 dark:hover:border-emerald-500/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-bold text-sm text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {item.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-700 dark:text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-950 dark:text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <ul className="space-y-2 mb-7">
                    {item.deliverables.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => onSelectService(item.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
