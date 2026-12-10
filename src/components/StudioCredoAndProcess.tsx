import React from 'react';
import { PROCESS_STEPS, WHY_CHOOSE_PILLARS, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';
import { SectionDivider } from './SectionDivider';

interface StudioCredoAndProcessProps {
  lang: Language;
}

export const StudioCredoAndProcess: React.FC<StudioCredoAndProcessProps> = ({ lang }) => {
  return (
    <div className="bg-[#FAF7F2]">
      {/* Section 10: Why Choose Us */}
      <section id="why-choose" className="scroll-mt-24 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#93743F]">
              {UI_COPY.whyChoose.kicker[lang]}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-tight text-[#1E1D1B] sm:text-4xl lg:text-[42px]">
              {UI_COPY.whyChoose.title[lang]}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between rounded-2xl border border-[#1E1D1B]/10 bg-[#EFE8DC]/35 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8965A]/50 hover:bg-[#EFE8DC]/60"
              >
                <div>
                  <span className="font-serif text-2xl font-medium text-[#B8965A] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#1E1D1B]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4C4740]">
                    {pillar.description[lang]}
                  </p>
                </div>
                <div className="mt-6 h-px w-10 bg-[#B8965A]/45" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="architectural" surface="ivory" />

      {/* Section 11: Our Design Process */}
      <section id="process" className="scroll-mt-24 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#93743F]">
              {UI_COPY.process.kicker[lang]}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-tight text-[#1E1D1B] sm:text-4xl lg:text-[42px]">
              {UI_COPY.process.title[lang]}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative border-t border-[#1E1D1B]/15 pt-6"
              >
                <div className="flex items-center justify-between text-xs text-[#93743F]">
                  <span className="font-semibold tracking-wider">
                    {item.durationHint[lang]}
                  </span>
                  <span className="font-serif text-lg font-medium text-[#B8965A] tabular-nums">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-medium text-[#1E1D1B]">
                  {item.title[lang]}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#4C4740]">
                  {item.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
