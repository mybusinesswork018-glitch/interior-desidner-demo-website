import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_DISCIPLINES, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onChangeLang }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#181715] text-[#EFE8DC]">
      <div
        className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-[#B8965A]/55 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#FAF7F2]"
            >
              KP INTERIOR
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#EFE8DC]/75">
              {UI_COPY.footer.tagline[lang]}
            </p>

            {/* Quick Language Switcher in Footer */}
            <div className="mt-6 flex items-center gap-2">
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'gu', label: 'ગુજરાતી' },
                  { code: 'hi', label: 'हिन्दी' },
                ] as const
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                    lang === item.code
                      ? 'border-[#B8965A] bg-[#B8965A] text-[#1E1D1B]'
                      : 'border-white/15 text-[#EFE8DC]/75 hover:border-[#B8965A]/50 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#D4B883]">
              {UI_COPY.footer.navigationHeading[lang]}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EFE8DC]/80">
              <li>
                <a href="#about" className="transition-colors hover:text-[#D4B883]">
                  {UI_COPY.nav.about[lang]}
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#D4B883]">
                  {UI_COPY.nav.services[lang]}
                </a>
              </li>
              <li>
                <a href="#portfolio" className="transition-colors hover:text-[#D4B883]">
                  {UI_COPY.nav.portfolio[lang]}
                </a>
              </li>
              <li>
                <a href="#before-after" className="transition-colors hover:text-[#D4B883]">
                  {UI_COPY.nav.transformations[lang]}
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#D4B883]">
                  {UI_COPY.nav.contact[lang]}
                </a>
              </li>
            </ul>
          </div>

          {/* Disciplines Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#D4B883]">
              {UI_COPY.footer.disciplinesHeading[lang]}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EFE8DC]/80">
              {SERVICE_DISCIPLINES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.anchorId}`}
                    className="transition-colors hover:text-[#D4B883]"
                  >
                    {service.title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio & Hours Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#D4B883]">
              {UI_COPY.footer.visitHeading[lang]}
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#EFE8DC]/80">
              <p>{BUSINESS_INFO.address[lang]}</p>
              <p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium text-[#FAF7F2] transition-colors hover:text-[#D4B883] tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4B883]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </p>
              <p className="text-xs text-[#EFE8DC]/65">
                {BUSINESS_INFO.hours[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Copyright Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#EFE8DC]/55 sm:flex-row sm:items-center">
          <p>
            © {year} {BUSINESS_INFO.name}. {UI_COPY.footer.rights[lang]}
          </p>
          <p>{BUSINESS_INFO.category[lang]} · Nava Naroda, Ahmedabad</p>
        </div>
      </div>
    </footer>
  );
};
