import React from 'react';
import { requestMountSection } from '../LazySection';

const FOOTER_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'Work', id: 'work' },
  { label: 'Process', id: 'process' },
  { label: 'Pricing', id: 'plans' },
  { label: 'Contact', id: 'contact' }
];

export const StudioFooter: React.FC = () => {
  const scrollTo = (id: string) => {
    requestMountSection(id);
    const run = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    run();
    window.setTimeout(run, 120);
  };

  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#090b10] py-10 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-white/10">
          <div className="flex items-center gap-3">
            <img
              src="/assets/gwl-crest.webp"
              alt="GWL WebLab"
              width={32}
              height={32}
              loading="lazy"
              className="w-8 h-8 rounded-lg object-cover border border-slate-200 dark:border-white/10"
            />
            <div>
              <div className="font-display font-bold text-base text-slate-950 dark:text-white">
                GWL WebLab
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Gwalior WebLab · Global WebLab
              </div>
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className="text-sm text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} GWL WebLab. Gwalior, Madhya Pradesh, India.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="tel:+917587939722" className="hover:text-slate-900 dark:hover:text-white">
              +91 75879 39722
            </a>
            <a href="mailto:gwaliorweblabs@gmail.com" className="hover:text-slate-900 dark:hover:text-white">
              gwaliorweblabs@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
