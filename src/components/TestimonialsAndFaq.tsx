import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Quote } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIAL_SLOTS, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';
import { SectionDivider } from './SectionDivider';

interface TestimonialsAndFaqProps {
  lang: Language;
}

export const TestimonialsAndFaq: React.FC<TestimonialsAndFaqProps> = ({ lang }) => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  return (
    <div className="bg-[#EFE8DC]/35">
      {/* Section 12: Client Testimonials (Honest Editable Slots) */}
      <section id="testimonials" className="scroll-mt-24 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#93743F]">
                {UI_COPY.testimonials.kicker[lang]}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-tight text-[#1E1D1B] sm:text-4xl lg:text-[42px]">
                {UI_COPY.testimonials.title[lang]}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4C4740]">
                {UI_COPY.testimonials.subtitle[lang]}
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1E1D1B]/20 bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold text-[#1E1D1B] whitespace-nowrap shrink-0 transition-colors hover:border-[#B8965A] hover:bg-[#1E1D1B] hover:text-[#FAF7F2]"
            >
              <span>{UI_COPY.testimonials.ctaText[lang]}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TESTIMONIAL_SLOTS.map((slot) => (
              <article
                key={slot.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1E1D1B]/10 bg-[#FAF7F2] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#93743F]">
                      {slot.spaceTag[lang]}
                    </span>
                    <Quote className="h-4 w-4 text-[#B8965A]/70" />
                  </div>

                  <p className="mt-5 font-serif text-lg leading-relaxed text-[#2D2B28]">
                    “{slot.placeholderQuote[lang]}”
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1E1D1B]/8 pt-4 text-xs text-[#6B645B]">
                  <p className="font-medium text-[#1E1D1B]">{slot.slotLabel[lang]}</p>
                  <p className="mt-0.5">{slot.attributionNote[lang]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="minimal" surface="champagne" />

      {/* Section 13: Frequently Asked Questions */}
      <section id="faq" className="scroll-mt-24 py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.18em] text-[#93743F]">
              {UI_COPY.faq.kicker[lang]}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-tight text-[#1E1D1B] sm:text-4xl lg:text-[42px]">
              {UI_COPY.faq.title[lang]}
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#1E1D1B]/12 border-t border-b border-[#1E1D1B]/12">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer transition-colors hover:text-[#93743F]"
                  >
                    <span className="font-serif text-lg font-medium text-[#1E1D1B] sm:text-xl">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#B8965A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm leading-relaxed text-[#4C4740] sm:text-[15px]">
                      {item.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
