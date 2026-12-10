import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ContactSection } from './components/ContactSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SectionDivider } from './components/SectionDivider';
import { ServicesSection } from './components/ServicesSection';
import { StudioCredoAndProcess } from './components/StudioCredoAndProcess';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import type { Language } from './types/content';

const LANG_STORAGE_KEY = 'kp_interior_lang';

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

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [lang]);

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
    <MotionConfig reducedMotion="user">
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

          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <AboutSection lang={lang} />
          </motion.div>

          <SectionDivider variant="crest" surface="ivory" />

          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <ServicesSection
              lang={lang}
              onSelectServiceForInquiry={setSelectedServiceForInquiry}
            />
          </motion.div>

          <SectionDivider variant="architectural" surface="ivory" />

          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <PortfolioSection lang={lang} />
          </motion.div>

          <SectionDivider variant="filigree" surface="dark" className="pt-4" />

          <BeforeAfterSection lang={lang} />

          <SectionDivider variant="minimal" surface="dark" className="pb-4" />

          <StudioCredoAndProcess lang={lang} />

          <SectionDivider variant="crest" surface="ivory" />

          <TestimonialsAndFaq lang={lang} />

          <SectionDivider variant="architectural" surface="ivory" />

          <ContactSection
            lang={lang}
            preselectedService={selectedServiceForInquiry}
            quotaExceeded={quotaExceeded}
          />
        </main>

        <Footer lang={lang} onChangeLang={setLang} />
        <FloatingActions lang={lang} />
      </div>
    </MotionConfig>
  );
}
