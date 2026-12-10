import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, STUDIO_IMAGES, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';
import { OptimizedImage } from './OptimizedImage';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  return (
    <section id="about" className="section-defer scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#93743F]">
                {UI_COPY.about.kicker[lang]}
              </p>

              <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-tight text-[#1E1D1B] sm:text-4xl lg:text-[42px]">
                {UI_COPY.about.title[lang]}
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#4C4740] sm:text-base">
                <p>{UI_COPY.about.paragraphOne[lang]}</p>
                <p>{UI_COPY.about.paragraphTwo[lang]}</p>
              </div>
            </div>

            {/* Clean Hairline Studio Facts */}
            <div className="mt-10 divide-y divide-[#1E1D1B]/10 border-t border-b border-[#1E1D1B]/10">
              <div className="flex items-start gap-4 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8965A]" />
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-[#6B645B]">
                    {UI_COPY.about.studioLabel[lang]}
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[#1E1D1B]">
                    {BUSINESS_INFO.address[lang]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 divide-y divide-[#1E1D1B]/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="flex items-start gap-3.5 py-4 sm:pr-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B8965A]" />
                  <div>
                    <span className="block text-xs font-semibold tracking-wider text-[#6B645B]">
                      {UI_COPY.about.callLabel[lang]}
                    </span>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block text-sm font-medium text-[#1E1D1B] transition-colors hover:text-[#93743F] tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4 sm:pl-6">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B8965A]" />
                  <div>
                    <span className="block text-xs font-semibold tracking-wider text-[#6B645B]">
                      {UI_COPY.about.availabilityLabel[lang]}
                    </span>
                    <p className="mt-1 text-sm text-[#1E1D1B]">
                      {BUSINESS_INFO.hours[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Architectural Visual Column */}
          <div className="lg:col-span-6">
            <div className="animate-float-delayed-1 relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#1E1D1B]/10 bg-[#EFE8DC] shadow-[0_14px_34px_rgba(30,29,27,0.06)] lg:min-h-[480px]">
              <OptimizedImage
                src={STUDIO_IMAGES.afterLiving}
                alt="Warm ivory limewash living room interior curated by KP Interior"
                width={1200}
                height={896}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1D1B]/75 via-[#1E1D1B]/25 to-transparent p-6">
                <p className="text-xs font-medium tracking-wider text-[#EFE8DC]">
                  {BUSINESS_INFO.name} · {BUSINESS_INFO.category[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
