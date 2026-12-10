import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { BUSINESS_INFO, UI_COPY, WHATSAPP_PREFILL } from '../data/siteContent';
import type { Language } from '../types/content';

interface FloatingActionsProps {
  lang: Language;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ lang }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 450);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    WHATSAPP_PREFILL[lang]
  )}`;

  return (
    <div>
      {/* Back to Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={UI_COPY.floating.backToTop[lang]}
        title={UI_COPY.floating.backToTop[lang]}
        className={`fixed right-4 bottom-4 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[#1E1D1B]/15 bg-[#FAF7F2]/95 text-[#1E1D1B] shadow-md backdrop-blur-sm cursor-pointer transition-all duration-200 hover:border-[#B8965A] hover:bg-[#1E1D1B] hover:text-[#FAF7F2] sm:right-6 sm:bottom-6 ${
          showBackToTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      {/* Stationary Floating WhatsApp Button (Bottom-Left) */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${UI_COPY.floating.whatsappTooltip[lang]} (${BUSINESS_INFO.phoneDisplay})`}
        title={UI_COPY.floating.whatsappTooltip[lang]}
        className="group fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4B883]/45 bg-[#1F5E3B] text-white shadow-[0_8px_24px_rgba(30,29,27,0.28)] transition-transform duration-150 hover:scale-105 hover:bg-[#194E31] active:scale-95 sm:bottom-6 sm:left-6"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current"
          aria-hidden="true"
        >
          <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.93.55 3.81 1.6 5.44L2.04 22l4.72-1.52A9.97 9.97 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2zm5.82 14.18c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.39-.15-.19-1.19-1.58-1.19-3.02 0-1.44.75-2.14 1.02-2.43.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.08.15.13.32.02.51-.1.19-.15.31-.3.48-.15.17-.32.38-.45.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.02 1.12.99 2.07 1.3 2.36 1.45.29.15.46.12.63-.07.17-.19.73-.85.93-1.14.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.08.12.08.7-.16 1.38z" />
        </svg>
        <span className="pointer-events-none absolute left-14 hidden rounded-lg border border-[#1E1D1B]/10 bg-[#1E1D1B] px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#FAF7F2] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 sm:block">
          {UI_COPY.floating.whatsappTooltip[lang]}
        </span>
      </a>
    </div>
  );
};
