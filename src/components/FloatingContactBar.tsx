import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ArrowUp, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { openWhatsAppDirect } from '../utils/whatsapp';

interface FloatingContactBarProps {
  onStartConsultation: () => void;
}

export const FloatingContactBar: React.FC<FloatingContactBarProps> = ({ onStartConsultation }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const { t } = useLanguage();
  const { theme, themeConfig } = useTheme();
  const isLight = theme === 'clean-light' || !themeConfig.isDark;

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
        setShowStickyBar(window.scrollY > 450);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppClick = () => {
    const lines = [
      '👋 *Namaste & Hello GWL WebLab Team,*',
      '',
      'I am visiting your website and would like to consult with you about building a high-performance website and growing our business online.',
      '',
      '⚡ *CONSULTATION REQUEST:*',
      'Could we schedule a quick discussion to review our requirements, pricing plans, and project timeline?',
      '',
      'Looking forward to your guidance! 🚀'
    ];
    openWhatsAppDirect(lines.join('\n'));
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+917587939722';
  };

  return (
    <>
      {/* Scroll Progress Bar at very top of screen */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full transition-all duration-150"
          style={{
            width: `${scrollProgress}%`,
            background: `linear-gradient(90deg, ${themeConfig.primaryColor}, ${themeConfig.accentColor})`
          }}
        />
      </div>

      {/* Floating WhatsApp Action Pill (Desktop Bottom Right only; mobile uses sticky bar) */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3 pointer-events-auto">
        <button
          onClick={handleWhatsAppClick}
          aria-label="Chat on WhatsApp with GWL Weblab"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-xs sm:text-sm shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_40px_rgba(37,211,102,0.6)] transition-all transform hover:-translate-y-1 cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 fill-black" />
          <span className="font-semibold">{t.floatingBar.chatWhatsApp}</span>
        </button>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar (Compact, theme-aware, safe-area compliant) */}
      {showStickyBar && (
        <div
          className={`fixed bottom-0 left-0 right-0 z-40 sm:hidden backdrop-blur-xl border-t px-3 pt-2 pb-safe flex items-center gap-2 transition-colors ${
            isLight
              ? 'bg-white/95 border-slate-200 text-slate-900 shadow-[0_-8px_24px_rgba(15,23,42,0.12)]'
              : 'bg-[#090e1c]/95 border-white/10 text-white shadow-[0_-8px_30px_rgba(0,0,0,0.8)]'
          }`}
        >
          <button
            type="button"
            onClick={handleWhatsAppClick}
            className={`flex-1 min-h-[44px] py-2 px-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer ${
              isLight
                ? 'bg-[#25D366]/15 border border-[#25D366]/50 text-emerald-800'
                : 'bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366]'
            }`}
          >
            <MessageCircle className="w-4 h-4 fill-current shrink-0" />
            <span className="truncate">{t.floatingBar.whatsappShort}</span>
          </button>

          <button
            type="button"
            onClick={handleCallClick}
            className={`flex-1 min-h-[44px] py-2 px-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer ${
              isLight
                ? 'bg-slate-100 border border-slate-300 text-slate-900'
                : 'bg-white/5 border border-white/10 text-white'
            }`}
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.floatingBar.callUs}</span>
          </button>

          <button
            type="button"
            onClick={onStartConsultation}
            className="flex-[1.35] min-h-[44px] py-2 px-3 rounded-xl theme-btn-primary font-extrabold text-xs flex items-center justify-center cursor-pointer"
          >
            <span className="truncate">{t.floatingBar.getStarted}</span>
          </button>
        </div>
      )}
    </>
  );
};
