import React, { useState, useEffect, Suspense, lazy } from 'react';
import { MessageCircle } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LazySection, requestMountSection } from './components/LazySection';
import { getWhatsAppUrl } from './utils/whatsapp';
import { SpeedInsights } from '@vercel/speed-insights/react';

// Code-split lean below-the-fold studio sections
const StudioServices = lazy(() =>
  import('./components/studio/StudioServices').then((m) => ({ default: m.StudioServices }))
);
const StudioWork = lazy(() =>
  import('./components/studio/StudioWork').then((m) => ({ default: m.StudioWork }))
);
const StudioProcess = lazy(() =>
  import('./components/studio/StudioProcess').then((m) => ({ default: m.StudioProcess }))
);
const StudioPricing = lazy(() =>
  import('./components/studio/StudioPricing').then((m) => ({ default: m.StudioPricing }))
);
const StudioContactFaq = lazy(() =>
  import('./components/studio/StudioContactFaq').then((m) => ({ default: m.StudioContactFaq }))
);
const StudioFooter = lazy(() =>
  import('./components/studio/StudioFooter').then((m) => ({ default: m.StudioFooter }))
);

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Business Plan (₹29,999)');

  // Clear any legacy #social-command-center hash so the Agency Website always loads cleanly at the top
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (
      window.location.hash === '#social-command-center' ||
      window.location.hash === '#command-center'
    ) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const scrollToSection = (sectionId: string, focusId?: string) => {
    requestMountSection(sectionId);
    const attempt = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        if (focusId) {
          window.setTimeout(() => document.getElementById(focusId)?.focus(), 450);
        }
      }
    };
    attempt();
    window.setTimeout(attempt, 130);
  };

  const handleStartProject = (serviceLabel?: string) => {
    if (serviceLabel) setSelectedService(serviceLabel);
    scrollToSection('contact', 'contact-name');
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#090b10] text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <Navbar onOpenProjectModal={() => handleStartProject()} />

        <main>
          <Hero
            onStartProject={() => handleStartProject()}
            onViewPlans={() => scrollToSection('plans')}
          />

          <LazySection anchorId="services" minHeight="520px">
            <StudioServices onSelectService={(svc) => handleStartProject(svc)} />
          </LazySection>

          <LazySection anchorId="work" minHeight="540px">
            <StudioWork onSelectInquiry={(topic) => handleStartProject(topic)} />
          </LazySection>

          <LazySection anchorId="process" minHeight="460px">
            <StudioProcess />
          </LazySection>

          <LazySection anchorId="plans" minHeight="560px">
            <StudioPricing onSelectPlan={(planLabel) => handleStartProject(planLabel)} />
          </LazySection>

          <LazySection anchorId="contact" minHeight="540px">
            <StudioContactFaq initialService={selectedService} />
          </LazySection>
        </main>

        <LazySection minHeight="180px">
          <StudioFooter />
        </LazySection>

        {/* Single unobtrusive WhatsApp floating shortcut */}
        <a
          href={getWhatsAppUrl('Hi GWL WebLab, I would like to discuss a website project.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with GWL WebLab on WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 h-12 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-lg transition-colors"
          style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
        >
          <MessageCircle className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <SpeedInsights debug={false} />
      </div>
    </ThemeProvider>
  );
}
