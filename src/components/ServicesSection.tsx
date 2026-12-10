import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICE_DISCIPLINES, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';
import { OptimizedImage } from './OptimizedImage';

interface ServicesSectionProps {
  lang: Language;
  onSelectServiceForInquiry: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onSelectServiceForInquiry,
}) => {
  const handleDiscuss = (serviceId: string) => {
    onSelectServiceForInquiry(serviceId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section-defer scroll-mt-24 bg-[#EFE8DC]/45 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Intro */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.18em] text-[#93743F]">
            {UI_COPY.servicesSection.kicker[lang]}
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-tight text-[#1E1D1B] sm:text-4xl lg:text-[42px]">
            {UI_COPY.servicesSection.title[lang]}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4C4740] sm:text-base">
            {UI_COPY.servicesSection.subtitle[lang]}
          </p>
        </div>

        {/* Dedicated Discipline Showcase Rows (Residential, Kitchen, Bedroom & Living, Commercial) */}
        <div className="mt-14 space-y-14 lg:space-y-20">
          {SERVICE_DISCIPLINES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.anchorId}
                className="scroll-mt-28 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-[#1E1D1B]/10 bg-[#FAF7F2] p-5 transition-colors duration-200 hover:border-[#B8965A]/45 sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-8"
              >
                {/* Photo Container */}
                <div
                  className={`overflow-hidden rounded-xl bg-[#EFE8DC] lg:col-span-6 ${
                    idx === 0
                      ? 'animate-float-gentle'
                      : idx === 1
                        ? 'animate-float-delayed-2'
                        : ''
                  } ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="group relative aspect-[4/3] h-full w-full overflow-hidden">
                    <OptimizedImage
                      src={service.image}
                      alt={service.imageAlt[lang]}
                      width={1200}
                      height={896}
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                {/* Details Container */}
                <div
                  className={`flex flex-col justify-between lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs font-medium text-[#93743F]">
                      <span className="tabular-nums">{service.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.subtitle[lang]}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl font-medium tracking-tight text-[#1E1D1B] sm:text-3xl">
                      {service.title[lang]}
                    </h3>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#4C4740] sm:text-[15px]">
                      {service.description[lang]}
                    </p>

                    <div className="mt-6 border-t border-[#1E1D1B]/10 pt-5">
                      <h4 className="text-xs font-semibold tracking-wider text-[#6B645B]">
                        {UI_COPY.servicesSection.scopeHeading[lang]}
                      </h4>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {service.scopeNotes[lang].map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#2D2B28] sm:text-[13px]"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8965A]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 border-t border-[#1E1D1B]/10 pt-4">
                      <span className="block text-xs font-semibold tracking-wider text-[#6B645B]">
                        {UI_COPY.servicesSection.materialHeading[lang]}
                      </span>
                      <p className="mt-1 text-xs font-medium text-[#1E1D1B] sm:text-[13px]">
                        {service.materialPalette[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1E1D1B]/10 pt-5">
                    <span className="text-xs text-[#6B645B]">
                      {service.customizableNote[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDiscuss(service.id)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1E1D1B] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 hover:bg-[#93743F] active:scale-[0.98]"
                    >
                      <span>{UI_COPY.servicesSection.inquireServiceCta[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
