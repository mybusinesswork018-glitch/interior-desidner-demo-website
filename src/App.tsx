import { Suspense, lazy, useEffect, useState } from 'react';
import { FloatingActions } from './components/FloatingActions';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { RevealSection } from './components/RevealSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SectionDivider } from './components/SectionDivider';
import type { Language } from './types/content';

// Code-split below-the-fold sections for ultra-fast initial paint
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({ default: m.PortfolioSection }))
);
const BeforeAfterSection = lazy(() =>
  import('./components/BeforeAfterSection').then((m) => ({
    default: m.BeforeAfterSection,
  }))
);
const StudioCredoAndProcess = lazy(() =>
  import('./components/StudioCredoAndProcess').then((m) => ({
    default: m.StudioCredoAndProcess,
  }))
);
const TestimonialsAndFaq = lazy(() =>
  import('./components/TestimonialsAndFaq').then((m) => ({
    default: m.TestimonialsAndFaq,
  }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

const LANG_STORAGE_KEY = 'kp_interior_lang';

const SCRIPT_FONT_URLS: Partial<Record<Language, string>> = {
  gu: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Gujarati:wght@400;500;600&display=swap',
  hi: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600&display=swap',
};

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (saved === 'en' || saved === 'gu' || saved === 'hi') {
    return saved;
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState('');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Sync HTML lang, localStorage, and on-demand script fonts for Gujarati/Hindi
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const fontUrl = SCRIPT_FONT_URLS[lang];
    if (fontUrl) {
      const linkId = `kp-font-${lang}`;
      if (!document.getElementById(linkId)) {
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = fontUrl;
        document.head.appendChild(link);
      }
    }
  }, [lang]);

  // Prefetch lazy section chunks on browser idle so navigation clicks feel instant
  useEffect(() => {
    const prefetchSections = () => {
      void import('./components/AboutSection');
      void import('./components/ServicesSection');
      void import('./components/PortfolioSection');
      void import('./components/BeforeAfterSection');
      void import('./components/StudioCredoAndProcess');
      void import('./components/TestimonialsAndFaq');
      void import('./components/ContactSection');
      void import('./components/Footer');
    };

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetchSections, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(prefetchSections, 600);
    return () => globalThis.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF7F2] text-[#1E1D1B]">
      {quotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <ScrollProgressBar />
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        quotaExceededBanner={quotaExceeded}
      />

      <main>
        <HeroSection lang={lang} />

        <SectionDivider variant="minimal" surface="ivory" className="pt-4" />

        <Suspense fallback={<div id="about" className="min-h-[520px]" />}>
          <RevealSection>
            <AboutSection lang={lang} />
          </RevealSection>
        </Suspense>

        <SectionDivider variant="crest" surface="ivory" />

        <Suspense fallback={<div id="services" className="min-h-[720px]" />}>
          <RevealSection>
            <ServicesSection
              lang={lang}
              onSelectServiceForInquiry={setSelectedServiceForInquiry}
            />
          </RevealSection>
        </Suspense>

        <SectionDivider variant="architectural" surface="ivory" />

        <Suspense fallback={<div id="portfolio" className="min-h-[680px]" />}>
          <RevealSection>
            <PortfolioSection lang={lang} />
          </RevealSection>
        </Suspense>

        <SectionDivider variant="filigree" surface="dark" className="pt-4" />

        <Suspense
          fallback={<div id="before-after" className="min-h-[640px] bg-[#1E1D1B]" />}
        >
          <BeforeAfterSection lang={lang} />
        </Suspense>

        <SectionDivider variant="minimal" surface="dark" className="pb-4" />

        <Suspense fallback={<div id="why-choose" className="min-h-[620px]" />}>
          <StudioCredoAndProcess lang={lang} />
        </Suspense>

        <SectionDivider variant="crest" surface="ivory" />

        <Suspense fallback={<div id="testimonials" className="min-h-[620px]" />}>
          <TestimonialsAndFaq lang={lang} />
        </Suspense>

        <SectionDivider variant="architectural" surface="ivory" />

        <Suspense fallback={<div id="contact" className="min-h-[640px]" />}>
          <ContactSection
            lang={lang}
            preselectedService={selectedServiceForInquiry}
            quotaExceeded={quotaExceeded}
          />
        </Suspense>
      </main>

      <Suspense fallback={<div className="min-h-[320px] bg-[#181715]" />}>
        <Footer lang={lang} onChangeLang={setLang} />
      </Suspense>

      <FloatingActions lang={lang} />
    </div>
  );
}
