import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, UI_COPY } from '../data/siteContent';
import type { Language, PortfolioCategory, PortfolioProject } from '../types/content';
import { OptimizedImage } from './OptimizedImage';

interface PortfolioSectionProps {
  lang: Language;
}

const FILTER_KEYS: PortfolioCategory[] = [
  'all',
  'residential',
  'kitchen',
  'bedroom-living',
  'commercial',
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const activeProject: PortfolioProject | null =
    lightboxIndex !== null && filteredProjects[lightboxIndex]
      ? filteredProjects[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredProjects.length]);

  const handleCategoryChange = (cat: PortfolioCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section id="portfolio" className="section-defer scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#93743F]">
              {UI_COPY.portfolio.kicker[lang]}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-tight text-[#1E1D1B] sm:text-4xl lg:text-[42px]">
              {UI_COPY.portfolio.title[lang]}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4C4740] sm:text-base">
              {UI_COPY.portfolio.subtitle[lang]}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Portfolio Categories"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1E1D1B]/10 bg-[#EFE8DC]/65 p-1.5"
          >
            {FILTER_KEYS.map((categoryKey) => {
              const isActive = activeCategory === categoryKey;
              return (
                <button
                  key={categoryKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(categoryKey)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ${
                    isActive
                      ? 'bg-[#1E1D1B] text-[#FAF7F2] shadow-sm'
                      : 'text-[#4C4740] hover:bg-[#FAF7F2]/70 hover:text-[#1E1D1B]'
                  }`}
                >
                  {UI_COPY.portfolio.categories[categoryKey][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento-Inspired Portfolio Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const isFeatureSpan = activeCategory === 'all' && idx === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#1E1D1B]/10 bg-[#FAF7F2] transition-all duration-200 hover:border-[#B8965A]/50 hover:shadow-[0_14px_40px_rgba(30,29,27,0.06)] ${
                  isFeatureSpan ? 'md:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${UI_COPY.portfolio.inspectLabel[lang]}: ${project.title[lang]}`}
                  className="relative block w-full cursor-pointer overflow-hidden bg-[#EFE8DC] text-left focus-visible:outline-2 focus-visible:outline-[#B8965A]"
                >
                  <div
                    className={`w-full overflow-hidden ${
                      isFeatureSpan ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <OptimizedImage
                      src={project.image}
                      alt={project.imageAlt[lang]}
                      width={1200}
                      height={896}
                      sizes={isFeatureSpan ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1E1D1B]/82 px-3 py-1.5 text-[11px] font-medium text-[#FAF7F2] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-[#D4B883]" />
                    <span>{UI_COPY.portfolio.inspectLabel[lang]}</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B645B]">
                      <span className="font-medium text-[#93743F]">
                        {project.categoryLabel[lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.conceptStatus[lang]}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-medium text-[#1E1D1B] sm:text-2xl">
                      {project.title[lang]}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4C4740]">
                      {project.summary[lang]}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#1E1D1B]/8 pt-3.5 text-xs text-[#6B645B]">
                    {project.materials[lang]}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeProject && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#1E1D1B] text-[#FAF7F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4B883]">
                <span>{activeProject.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#EFE8DC]/75">
                  {activeProject.conceptStatus[lang]}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={UI_COPY.portfolio.lightboxClose[lang]}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#FAF7F2] cursor-pointer transition-colors hover:border-[#B8965A] hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Viewport */}
            <div className="relative flex-1 overflow-hidden bg-[#141210]">
              <OptimizedImage
                src={activeProject.image}
                alt={activeProject.imageAlt[lang]}
                width={1200}
                height={896}
                sizes="90vw"
                priority
                className="max-h-[58vh] w-full object-contain"
              />

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label={UI_COPY.portfolio.lightboxPrev[lang]}
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredProjects.length) %
                          filteredProjects.length
                      )
                    }
                    className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/20 bg-[#1E1D1B]/80 p-2.5 text-white cursor-pointer transition-colors hover:border-[#B8965A] hover:bg-[#1E1D1B]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label={UI_COPY.portfolio.lightboxNext[lang]}
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredProjects.length)
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/20 bg-[#1E1D1B]/80 p-2.5 text-white cursor-pointer transition-colors hover:border-[#B8965A] hover:bg-[#1E1D1B]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Footer Metadata */}
            <div className="border-t border-white/10 px-6 py-5">
              <h3 className="font-serif text-2xl font-medium text-[#FAF7F2]">
                {activeProject.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#EFE8DC]/85">
                {activeProject.summary[lang]}
              </p>
              <p className="mt-3 text-xs text-[#D4B883]">
                {UI_COPY.portfolio.lightboxMaterials[lang]}: {activeProject.materials[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
