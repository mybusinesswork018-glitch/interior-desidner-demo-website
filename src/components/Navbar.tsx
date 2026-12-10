import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { SERVICE_DISCIPLINES, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  quotaExceededBanner?: boolean;
}

const LANG_OPTIONS: { code: Language; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'gu', label: 'ગુજરાતી', short: 'ગુજ' },
  { code: 'hi', label: 'हिन्दी', short: 'हिं' },
];

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  quotaExceededBanner = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement | null>(null);
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const currentLangOption = LANG_OPTIONS.find((item) => item.code === lang) ?? LANG_OPTIONS[0];

  const handleNavClick = () => {
    setServicesOpen(false);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed right-0 left-0 z-40 transition-all duration-300 ${
        quotaExceededBanner ? 'top-10' : 'top-0'
      } ${
        scrolled
          ? 'border-b border-[#1E1D1B]/10 bg-[#FAF7F2]/92 shadow-[0_6px_28px_rgba(30,29,27,0.06)] backdrop-blur-md'
          : 'border-b border-white/15 bg-gradient-to-b from-[#1A1815]/70 via-[#1A1815]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:h-[72px] lg:gap-8 lg:px-10">
        {/* Zone 1: Clean single-element Brand Wordmark */}
        <a
          href="#hero"
          onClick={handleNavClick}
          className={`font-serif text-xl font-semibold tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors sm:text-2xl ${
            scrolled ? 'text-[#1E1D1B]' : 'text-[#FAF7F2]'
          }`}
        >
          KP INTERIOR
        </a>

        {/* Zone 2: Clean single-line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 text-[13px] font-medium tracking-wide lg:flex xl:gap-7"
        >
          <a
            href="#about"
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#B8965A] after:transition-transform after:duration-200 hover:after:scale-x-100 ${
              scrolled
                ? 'text-[#2D2B28] hover:text-[#1E1D1B]'
                : 'text-[#FAF7F2]/90 hover:text-white'
            }`}
          >
            {UI_COPY.nav.about[lang]}
          </a>

          {/* Services Dropdown */}
          <div className="relative" ref={servicesRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`flex items-center gap-1 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                scrolled
                  ? 'text-[#2D2B28] hover:text-[#1E1D1B]'
                  : 'text-[#FAF7F2]/90 hover:text-white'
              }`}
            >
              <span>{UI_COPY.nav.services[lang]}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#B8965A]' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-0 mt-3 w-72 rounded-xl border border-[#1E1D1B]/10 bg-[#FAF7F2] p-2 shadow-xl">
                <a
                  href="#services"
                  onClick={handleNavClick}
                  className="block rounded-lg px-3.5 py-2.5 text-xs font-semibold tracking-wider text-[#93743F] transition-colors hover:bg-[#EFE8DC]"
                >
                  {UI_COPY.nav.services[lang]}
                </a>
                <div className="my-1 h-px bg-[#1E1D1B]/8" />
                {SERVICE_DISCIPLINES.map((service) => (
                  <a
                    key={service.id}
                    href={`#${service.anchorId}`}
                    onClick={handleNavClick}
                    className="flex items-start gap-2.5 rounded-lg px-3.5 py-2.5 text-left transition-colors hover:bg-[#EFE8DC]"
                  >
                    <span className="mt-0.5 text-[11px] font-medium text-[#B8965A] tabular-nums">
                      {service.index}
                    </span>
                    <span className="text-[13px] font-medium text-[#1E1D1B]">
                      {service.title[lang]}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#portfolio"
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#B8965A] after:transition-transform after:duration-200 hover:after:scale-x-100 ${
              scrolled
                ? 'text-[#2D2B28] hover:text-[#1E1D1B]'
                : 'text-[#FAF7F2]/90 hover:text-white'
            }`}
          >
            {UI_COPY.nav.portfolio[lang]}
          </a>

          <a
            href="#before-after"
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#B8965A] after:transition-transform after:duration-200 hover:after:scale-x-100 ${
              scrolled
                ? 'text-[#2D2B28] hover:text-[#1E1D1B]'
                : 'text-[#FAF7F2]/90 hover:text-white'
            }`}
          >
            {UI_COPY.nav.transformations[lang]}
          </a>

          <a
            href="#contact"
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#B8965A] after:transition-transform after:duration-200 hover:after:scale-x-100 ${
              scrolled
                ? 'text-[#2D2B28] hover:text-[#1E1D1B]'
                : 'text-[#FAF7F2]/90 hover:text-white'
            }`}
          >
            {UI_COPY.nav.contact[lang]}
          </a>
        </nav>

        {/* Zone 3: Language Switcher + Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0 sm:gap-3">
          {/* Stylish Language Switcher */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-label="Select Language"
              aria-expanded={langOpen}
              className={`flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ${
                scrolled
                  ? 'border-[#1E1D1B]/15 bg-[#EFE8DC]/70 text-[#1E1D1B] hover:border-[#B8965A] hover:bg-[#EFE8DC]'
                  : 'border-white/25 bg-black/25 text-[#FAF7F2] hover:border-[#B8965A] hover:bg-black/40'
              }`}
            >
              <Globe className="h-3.5 w-3.5 text-[#B8965A]" />
              <span>{currentLangOption.short}</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-150 ${
                  langOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langOpen && (
              <div className="absolute top-full right-0 mt-2 w-36 rounded-xl border border-[#1E1D1B]/10 bg-[#FAF7F2] p-1.5 shadow-xl">
                {LANG_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => {
                      onChangeLang(option.code);
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium cursor-pointer transition-colors ${
                      lang === option.code
                        ? 'bg-[#1E1D1B] text-[#FAF7F2]'
                        : 'text-[#2D2B28] hover:bg-[#EFE8DC]'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="opacity-70">{option.short}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="#contact"
            className={`hidden items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] sm:inline-flex ${
              scrolled
                ? 'bg-[#1E1D1B] text-[#FAF7F2] hover:bg-[#93743F]'
                : 'bg-[#FAF7F2] text-[#1E1D1B] hover:bg-[#EFE8DC]'
            }`}
          >
            {UI_COPY.nav.cta[lang]}
          </a>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border cursor-pointer transition-colors lg:hidden ${
              scrolled
                ? 'border-[#1E1D1B]/15 text-[#1E1D1B] hover:bg-[#EFE8DC]'
                : 'border-white/25 text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1E1D1B]/10 bg-[#FAF7F2] px-5 py-5 shadow-xl lg:hidden">
          <div className="flex flex-col gap-1">
            <a
              href="#about"
              onClick={handleNavClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E1D1B] hover:bg-[#EFE8DC]"
            >
              {UI_COPY.nav.about[lang]}
            </a>
            <a
              href="#services"
              onClick={handleNavClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E1D1B] hover:bg-[#EFE8DC]"
            >
              {UI_COPY.nav.services[lang]}
            </a>
            <div className="ml-3 flex flex-col border-l border-[#B8965A]/40 pl-3">
              {SERVICE_DISCIPLINES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.anchorId}`}
                  onClick={handleNavClick}
                  className="rounded-lg px-2.5 py-2 text-xs font-medium text-[#6B645B] hover:bg-[#EFE8DC] hover:text-[#1E1D1B]"
                >
                  {service.index}. {service.title[lang]}
                </a>
              ))}
            </div>
            <a
              href="#portfolio"
              onClick={handleNavClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E1D1B] hover:bg-[#EFE8DC]"
            >
              {UI_COPY.nav.portfolio[lang]}
            </a>
            <a
              href="#before-after"
              onClick={handleNavClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E1D1B] hover:bg-[#EFE8DC]"
            >
              {UI_COPY.nav.transformations[lang]}
            </a>
            <a
              href="#contact"
              onClick={handleNavClick}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E1D1B] hover:bg-[#EFE8DC]"
            >
              {UI_COPY.nav.contact[lang]}
            </a>
          </div>
          <div className="mt-4 border-t border-[#1E1D1B]/10 pt-4">
            <a
              href="#contact"
              onClick={handleNavClick}
              className="flex w-full items-center justify-center rounded-lg bg-[#1E1D1B] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#93743F]"
            >
              {UI_COPY.nav.cta[lang]}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
