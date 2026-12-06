import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowRight, Maximize2, Minimize2 } from 'lucide-react';
import type { WorkstationDemoId } from './3d/HeroCore3D';

const HeroCore3D = lazy(() =>
  import('./3d/HeroCore3D').then((m) => ({ default: m.HeroCore3D }))
);

interface HeroProps {
  onStartProject: () => void;
  onViewPlans: () => void;
}

const SCREEN_PRESETS: { id: WorkstationDemoId; label: string }[] = [
  { id: 'studio', label: 'Studio Site' },
  { id: 'academy', label: 'Academy Portal' },
  { id: 'clinic', label: 'Clinic Booking' }
];

const WorkstationPlaceholder: React.FC = () => (
  <div className="w-full h-full flex items-center justify-center p-4">
    <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] p-5 shadow-xs">
      <div className="flex items-center gap-1.5 mb-4">
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        <span className="ml-2 text-[11px] font-medium text-slate-400">gwlweblab.com</span>
      </div>
      <div className="rounded-xl bg-slate-950 p-5 text-white mb-4">
        <div className="text-[11px] font-semibold tracking-wider uppercase text-emerald-400 mb-2">
          Live Studio Workstation
        </div>
        <div className="font-display font-bold text-xl leading-snug mb-3">
          Sub-second websites built to convert.
        </div>
        <div className="h-1.5 w-2/3 rounded-full bg-emerald-500/30 overflow-hidden">
          <div className="h-full w-4/5 rounded-full bg-emerald-400" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="rounded-lg bg-slate-50 dark:bg-white/5 py-2.5 px-2">
          <div className="text-sm font-bold text-slate-900 dark:text-white tabular-nums">99</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Speed</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-white/5 py-2.5 px-2">
          <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">0.6s</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Load</div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-white/5 py-2.5 px-2">
          <div className="text-sm font-bold text-slate-900 dark:text-white tabular-nums">#1</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Local SEO</div>
        </div>
      </div>
    </div>
  </div>
);

export const Hero: React.FC<HeroProps> = ({ onStartProject, onViewPlans }) => {
  const [mount3D, setMount3D] = useState(false);
  const [activeDemo, setActiveDemo] = useState<WorkstationDemoId>('studio');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setMount3D(true), { timeout: 220 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setMount3D(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      aria-label="GWL WebLab Hero"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400 mb-4">
              Gwalior WebLab · Web &amp; Growth Studio
            </p>

            <h1 className="font-display font-bold tracking-tight text-slate-950 dark:text-white text-[2.25rem] sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-balance mb-5">
              Fast websites and growth systems built to convert.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-8">
              We engineer high-speed websites, local Google SEO, and direct WhatsApp lead funnels
              so your business looks credible and wins more customers every day.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10">
              <button
                id="hero-start-project-btn"
                type="button"
                onClick={onStartProject}
                className="group min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                id="hero-view-plans-btn"
                type="button"
                onClick={onViewPlans}
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-white/[0.03] hover:bg-slate-50 dark:hover:bg-white/[0.07] text-slate-800 dark:text-slate-100 text-sm sm:text-base font-semibold transition-colors cursor-pointer"
              >
                Estimate Cost &amp; Plans
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-slate-200 dark:border-white/10 max-w-md">
              <div>
                <div className="font-display font-bold text-xl sm:text-2xl text-slate-950 dark:text-white tabular-nums">
                  &lt; 1s
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Page load speed
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-xl sm:text-2xl text-slate-950 dark:text-white tabular-nums">
                  7–14d
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Typical launch
                </div>
              </div>
              <div>
                <div className="font-display font-bold text-xl sm:text-2xl text-slate-950 dark:text-white tabular-nums">
                  100%
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Code ownership
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Web Studio Workstation + Live Controls */}
          <div className="lg:col-span-6">
            <div className="relative w-full h-[340px] sm:h-[420px] lg:h-[470px] rounded-2xl border border-slate-200/90 dark:border-white/10 bg-gradient-to-b from-slate-100/80 to-slate-50/40 dark:from-[#0f1420] dark:to-[#0a0d14] overflow-hidden">
              {mount3D ? (
                <Suspense fallback={<WorkstationPlaceholder />}>
                  <HeroCore3D
                    isVisible={true}
                    activeDemo={activeDemo}
                    expanded={expanded}
                    onToggleExpand={() => setExpanded((prev) => !prev)}
                    className="w-full h-full"
                  />
                </Suspense>
              ) : (
                <WorkstationPlaceholder />
              )}
            </div>

            {/* Interactive 3D Screen Switcher & Explode Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Switch 3D workstation screen preview"
                className="inline-flex items-center gap-1 p-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e]"
              >
                {SCREEN_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    role="tab"
                    aria-selected={activeDemo === preset.id}
                    onClick={() => setActiveDemo(preset.id)}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeDemo === preset.id
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11151e] hover:bg-slate-50 dark:hover:bg-white/5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              >
                {expanded ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Assemble 3D</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Expand 3D</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
              Drag the 3D workstation to rotate, or switch live website demos above.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
