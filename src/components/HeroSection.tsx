import React from 'react';
import { ArrowDownRight, ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, STUDIO_IMAGES, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';
import { OptimizedImage } from './OptimizedImage';

interface HeroSectionProps {
  lang: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#1E1D1B] pt-24 pb-14 sm:min-h-screen sm:pb-20"
    >
      {/* Full-bleed luxury interior photography */}
      <div className="absolute inset-0">
        <OptimizedImage
          src={STUDIO_IMAGES.heroLiving}
          alt="KP Interior luxury living room design in warm ivory, walnut, and brass"
          width={1376}
          height={768}
          sizes="100vw"
          priority
          className="h-full w-full object-cover object-center animate-float-hero"
        />
        {/* Measured dark contrast scrim ensuring >=4.5:1 legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#161411]/92 via-[#161411]/55 to-[#161411]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#161411]/75 via-[#161411]/30 to-transparent" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          {/* Clean unboxed location metadata */}
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#E6D6B8] sm:text-sm">
            {UI_COPY.hero.locationLine[lang]}
          </p>

          <h1
            className="font-serif font-medium tracking-tight text-[#FAF7F2]"
            style={{
              fontSize: 'clamp(2.35rem, 4.6vw, 4.25rem)',
              lineHeight: 1.08,
            }}
          >
            {UI_COPY.hero.headline[lang]}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EFE8DC]/90 sm:text-lg">
            {UI_COPY.hero.subheadline[lang]}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#FAF7F2] px-6 py-3.5 text-sm font-semibold text-[#1E1D1B] transition-all duration-150 hover:bg-[#EFE8DC] active:scale-[0.98]"
            >
              <span>{UI_COPY.hero.primaryCta[lang]}</span>
              <ArrowRight className="h-4 w-4 text-[#93743F] transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#before-after"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#FAF7F2]/35 bg-[#1E1D1B]/35 px-6 py-3.5 text-sm font-medium text-[#FAF7F2] backdrop-blur-sm transition-all duration-150 hover:border-[#B8965A] hover:bg-[#1E1D1B]/65 active:scale-[0.98]"
            >
              <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              <ArrowDownRight className="h-4 w-4 text-[#D4B883]" />
            </a>
          </div>
        </div>

        {/* Clean horizontal studio strip below hero focal area */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 text-xs text-[#EFE8DC]/85 sm:grid-cols-3 sm:gap-6 sm:text-sm">
          <div>
            <span className="block text-[11px] tracking-[0.16em] text-[#D4B883]">
              {BUSINESS_INFO.category[lang]}
            </span>
            <span className="mt-1 block font-medium text-[#FAF7F2]">
              {BUSINESS_INFO.name}
            </span>
          </div>
          <div>
            <span className="block text-[11px] tracking-[0.16em] text-[#D4B883]">
              {UI_COPY.about.availabilityLabel[lang]}
            </span>
            <span className="mt-1 block font-medium text-[#FAF7F2]">
              {UI_COPY.hero.hoursSummary[lang]}
            </span>
          </div>
          <div>
            <span className="block text-[11px] tracking-[0.16em] text-[#D4B883]">
              {UI_COPY.about.callLabel[lang]}
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-1 inline-flex items-center gap-1.5 font-medium text-[#FAF7F2] transition-colors hover:text-[#D4B883] tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4B883]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
