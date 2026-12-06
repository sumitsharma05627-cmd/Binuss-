import React, { useState, useEffect } from 'react';
import { ArrowUpRight, MapPin, Clock, Eye, Monitor, Smartphone, X, Check } from 'lucide-react';
import { PROJECTS } from '../../data/projects';

interface StudioWorkProps {
  onSelectInquiry: (topic: string) => void;
}

interface PreviewItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  url: string;
  accentColor: string;
  locationOrTime: string;
  deliverables: string[];
  stats: { label: string; value: string }[];
}

const TEMPLATES: PreviewItem[] = [
  {
    id: 'tpl-academy',
    title: 'Coaching & Academy',
    category: 'Education',
    tagline: 'Course catalog, faculty highlights, bilingual EN/HI toggle, and instant WhatsApp admission desk.',
    url: 'academy-preview.gwlweblab.com',
    accentColor: '#059669',
    locationOrTime: 'Launches in 3–5 days',
    deliverables: [
      'Bilingual English / Hindi switcher',
      'Course & fee matrix cards',
      '1-tap WhatsApp admission form',
      'Google Maps campus locator'
    ],
    stats: [
      { label: 'Speed', value: '99/100' },
      { label: 'Launch', value: '3–5 Days' },
      { label: 'Mobile UX', value: '100% Ready' }
    ]
  },
  {
    id: 'tpl-clinic',
    title: 'Clinic & Healthcare',
    category: 'Medical Practice',
    tagline: 'Specialty treatments list, doctor profile, Google Maps directions, and one-tap appointment booking.',
    url: 'clinic-preview.gwlweblab.com',
    accentColor: '#0284c7',
    locationOrTime: 'Launches in 4–6 days',
    deliverables: [
      'Clinical specialty breakdown',
      'Online appointment request form',
      'Direct call & WhatsApp triage',
      'Verified patient reviews block'
    ],
    stats: [
      { label: 'Speed', value: '99/100' },
      { label: 'Launch', value: '4–6 Days' },
      { label: 'Booking', value: '1-Tap Flow' }
    ]
  },
  {
    id: 'tpl-local',
    title: 'Cafe, Retail & Local Brand',
    category: 'Local Commerce',
    tagline: 'Visual menu or catalog showcase, store hours, Google reviews block, and direct order inquiry.',
    url: 'localbrand-preview.gwlweblab.com',
    accentColor: '#d97706',
    locationOrTime: 'Launches in 3–5 days',
    deliverables: [
      'Filterable product/menu gallery',
      'Opening hours & Google Maps pin',
      'WhatsApp quick order trigger',
      'Instagram feed showcase'
    ],
    stats: [
      { label: 'Speed', value: '98/100' },
      { label: 'Launch', value: '3–5 Days' },
      { label: 'Local SEO', value: 'Maps Ready' }
    ]
  },
  {
    id: 'tpl-creator',
    title: 'Creator Hub & Digital Store',
    category: 'Personal Brand',
    tagline: 'Link-in-bio hub, brand sponsorship kit, service packages, and direct payment/booking funnel.',
    url: 'creator-preview.gwlweblab.com',
    accentColor: '#7c3aed',
    locationOrTime: 'Launches in 4–7 days',
    deliverables: [
      'Bespoke creator storefront hub',
      'Sponsor pitch & media kit block',
      'Paid consultation / product links',
      'Direct DM & WhatsApp routing'
    ],
    stats: [
      { label: 'Speed', value: '99/100' },
      { label: 'Launch', value: '4–7 Days' },
      { label: 'Conversion', value: 'Direct CTA' }
    ]
  }
];

export const StudioWork: React.FC<StudioWorkProps> = ({ onSelectInquiry }) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'templates'>('projects');
  const [previewItem, setPreviewItem] = useState<PreviewItem | null>(null);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  const openProjectPreview = (project: (typeof PROJECTS)[number]) => {
    setViewportMode('desktop');
    setPreviewItem({
      id: project.id,
      title: project.title,
      category: project.category,
      tagline: project.tagline,
      url: project.websiteUrl?.replace(/^https?:\/\//, '') || `${project.id}.gwlweblab.com`,
      accentColor: project.accentColor,
      locationOrTime: project.location || 'Gwalior, M.P.',
      deliverables: project.deliverables.slice(0, 4),
      stats: project.stats
    });
  };

  return (
    <section
      id="work"
      aria-label="Selected Work and Templates"
      className="py-16 sm:py-24 border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 mb-3">
              Selected Work
            </p>
            <h2 className="font-display font-bold tracking-tight text-3xl sm:text-4xl text-slate-950 dark:text-white text-balance">
              Real client websites &amp; interactive blueprints.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Work view"
            className="inline-flex p-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'projects'}
              onClick={() => setActiveTab('projects')}
              className={`min-h-[38px] px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'projects'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Client Projects ({PROJECTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'templates'}
              onClick={() => setActiveTab('templates')}
              className={`min-h-[38px] px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'templates'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Quick Templates ({TEMPLATES.length})
            </button>
          </div>
        </div>

        {activeTab === 'projects' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50"
              >
                <div className="px-6 pt-5 pb-4 bg-slate-50 dark:bg-white/[0.02] border-b border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
                      {project.category}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {project.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-lg bg-white dark:bg-[#0b0f17] border border-slate-200/80 dark:border-white/10 px-3 py-2"
                      >
                        <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {st.value}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white mb-1.5">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {project.tagline}
                    </p>
                    {project.location && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{project.location}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openProjectPreview(project)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Interactive Preview</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectInquiry(`Website similar to ${project.title}`)}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                    >
                      <span>Build Similar</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEMPLATES.map((tpl) => (
              <article
                key={tpl.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {tpl.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <Clock className="w-3.5 h-3.5" />
                      {tpl.locationOrTime}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-950 dark:text-white mb-2">
                    {tpl.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {tpl.tagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setViewportMode('desktop');
                      setPreviewItem(tpl);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Preview Layout</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectInquiry(`${tpl.title} Template`)}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    <span>Use Blueprint</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Desktop / Mobile Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Interactive preview of ${previewItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0f141f] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Desktop / Mobile Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-white/10">
              <div className="min-w-0">
                <h3 className="font-display font-bold text-lg text-slate-950 dark:text-white truncate">
                  {previewItem.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {previewItem.url} · {previewItem.locationOrTime}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setViewportMode('desktop')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      viewportMode === 'desktop'
                        ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('mobile')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      viewportMode === 'mobile'
                        ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close preview"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Live Responsive Frame Preview */}
            <div className="p-5 sm:p-7 bg-slate-100/80 dark:bg-[#090c13] flex justify-center">
              <div
                className={`transition-all duration-300 rounded-2xl border border-slate-300 dark:border-white/15 bg-[#0b101d] text-white overflow-hidden shadow-xl ${
                  viewportMode === 'mobile' ? 'w-[320px]' : 'w-full'
                }`}
              >
                {/* Simulated browser/device top bar */}
                <div className="px-4 py-2.5 bg-slate-900 border-b border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <span className="truncate max-w-[200px]">{previewItem.url}</span>
                  <span className="text-emerald-400 font-semibold">HTTPS</span>
                </div>

                {/* Simulated live website hero inside preview */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-bold text-sm">{previewItem.title}</span>
                    <span
                      className="px-3 py-1 rounded-md text-[11px] font-bold text-slate-950"
                      style={{ backgroundColor: previewItem.accentColor }}
                    >
                      WhatsApp Now
                    </span>
                  </div>

                  <p
                    className="text-[11px] font-semibold uppercase tracking-widest mb-2"
                    style={{ color: previewItem.accentColor }}
                  >
                    {previewItem.category}
                  </p>
                  <h4
                    className={`font-display font-bold leading-tight mb-3 ${
                      viewportMode === 'mobile' ? 'text-xl' : 'text-2xl sm:text-3xl max-w-lg'
                    }`}
                  >
                    {previewItem.tagline}
                  </h4>

                  <div
                    className={`grid gap-3 my-6 ${
                      viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'
                    }`}
                  >
                    {previewItem.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-xl bg-white/[0.05] border border-white/10 p-3"
                      >
                        <div className="text-sm font-bold text-white">{st.value}</div>
                        <div className="text-[11px] text-slate-400">{st.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4 border-t border-white/10">
                    {previewItem.deliverables.map((d) => (
                      <div key={d} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: previewItem.accentColor }}
                        />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="px-5 py-4 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Built mobile-first with custom domain, SSL, and local SEO setup.
              </p>
              <button
                type="button"
                onClick={() => {
                  const title = previewItem.title;
                  setPreviewItem(null);
                  onSelectInquiry(`Website similar to ${title}`);
                }}
                className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request This Build</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
