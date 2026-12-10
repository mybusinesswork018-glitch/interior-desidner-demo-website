import React, { useCallback, useRef, useState } from 'react';
import { Check, MoveHorizontal } from 'lucide-react';
import { TRANSFORMATION_PROJECTS, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';
import { OptimizedImage } from './OptimizedImage';

interface BeforeAfterSectionProps {
  lang: Language;
}

const ArchitecturalBlueprint: React.FC<{
  type: 'kitchen' | 'bedroom';
  caption: string;
}> = ({ type, caption }) => {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#1F2428] p-4 text-[#D8D0C4] sm:p-6">
      {/* Subtle Architectural Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(216,208,196,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,208,196,0.22) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {type === 'kitchen' ? (
        <svg
          viewBox="0 0 800 600"
          className="relative z-10 h-full w-full"
          aria-hidden="true"
        >
          {/* Room boundary & ceiling slab */}
          <rect
            x="44"
            y="44"
            width="712"
            height="512"
            fill="none"
            stroke="#8B969E"
            strokeWidth="1.5"
          />
          <line x1="44" y1="110" x2="756" y2="110" stroke="#647078" strokeDasharray="6 6" />
          {/* Tall pantry cabinets outline */}
          <rect
            x="290"
            y="120"
            width="135"
            height="320"
            fill="rgba(216,208,196,0.04)"
            stroke="#D8D0C4"
            strokeWidth="1.5"
          />
          <line x1="358" y1="120" x2="358" y2="440" stroke="#9AA5AE" strokeWidth="1" />
          {/* Upper & lower modular grid */}
          <rect
            x="425"
            y="120"
            width="305"
            height="84"
            fill="rgba(216,208,196,0.05)"
            stroke="#D8D0C4"
            strokeWidth="1.5"
          />
          <rect
            x="425"
            y="290"
            width="305"
            height="150"
            fill="rgba(216,208,196,0.04)"
            stroke="#D8D0C4"
            strokeWidth="1.5"
          />
          <line x1="526" y1="290" x2="526" y2="440" stroke="#9AA5AE" strokeWidth="1" />
          <line x1="628" y1="290" x2="628" y2="440" stroke="#9AA5AE" strokeWidth="1" />
          {/* Chimney hood projection */}
          <rect
            x="530"
            y="120"
            width="102"
            height="100"
            fill="rgba(184,150,90,0.08)"
            stroke="#B8965A"
            strokeWidth="1.5"
          />
          {/* Island elevation wireframe */}
          <rect
            x="110"
            y="330"
            width="370"
            height="150"
            fill="rgba(239,232,220,0.06)"
            stroke="#B8965A"
            strokeWidth="2"
          />
          <line x1="110" y1="350" x2="480" y2="350" stroke="#B8965A" strokeWidth="1" />
          {/* Plumbing & electrical markers */}
          <circle cx="240" cy="316" r="10" fill="none" stroke="#B8965A" strokeWidth="1.5" />
          <line x1="230" y1="316" x2="250" y2="316" stroke="#B8965A" />
          <line x1="240" y1="306" x2="240" y2="326" stroke="#B8965A" />
          {/* Dimension lines */}
          <line x1="110" y1="512" x2="480" y2="512" stroke="#9AA5AE" strokeWidth="1" />
          <line x1="110" y1="504" x2="110" y2="520" stroke="#9AA5AE" />
          <line x1="480" y1="504" x2="480" y2="520" stroke="#9AA5AE" />
          <text x="295" y="532" textAnchor="middle" fill="#B8965A" fontSize="13" fontFamily="monospace">
            ISLAND COUNTER · ERGONOMIC CLEARANCE
          </text>
          <text x="580" y="96" textAnchor="middle" fill="#9AA5AE" fontSize="12" fontFamily="monospace">
            ELEVATION A — MODULAR GRID
          </text>
        </svg>
      ) : (
        <svg
          viewBox="0 0 800 600"
          className="relative z-10 h-full w-full"
          aria-hidden="true"
        >
          {/* Room boundary */}
          <rect
            x="44"
            y="44"
            width="712"
            height="512"
            fill="none"
            stroke="#8B969E"
            strokeWidth="1.5"
          />
          {/* Headboard fluted wall grid */}
          <rect
            x="110"
            y="84"
            width="430"
            height="340"
            fill="rgba(216,208,196,0.04)"
            stroke="#D8D0C4"
            strokeWidth="1.5"
          />
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={i}
              x1={140 + i * 28}
              y1="84"
              x2={140 + i * 28}
              y2="424"
              stroke={i % 4 === 0 ? '#B8965A' : '#58626A'}
              strokeWidth={i % 4 === 0 ? '1.3' : '0.8'}
            />
          ))}
          {/* Bed outline */}
          <rect
            x="220"
            y="270"
            width="230"
            height="170"
            fill="rgba(239,232,220,0.07)"
            stroke="#B8965A"
            strokeWidth="2"
          />
          {/* Floating nightstands */}
          <rect x="140" y="340" width="68" height="44" fill="none" stroke="#D8D0C4" strokeWidth="1.5" />
          <rect x="462" y="340" width="68" height="44" fill="none" stroke="#D8D0C4" strokeWidth="1.5" />
          {/* Pendant electrical drops */}
          <line x1="174" y1="84" x2="174" y2="265" stroke="#B8965A" strokeDasharray="5 4" strokeWidth="1.2" />
          <circle cx="174" cy="276" r="14" fill="none" stroke="#B8965A" strokeWidth="1.5" />
          <line x1="496" y1="84" x2="496" y2="265" stroke="#B8965A" strokeDasharray="5 4" strokeWidth="1.2" />
          <circle cx="496" cy="276" r="14" fill="none" stroke="#B8965A" strokeWidth="1.5" />
          {/* Window opening */}
          <rect x="590" y="100" width="136" height="330" fill="none" stroke="#9AA5AE" strokeWidth="1.5" />
          <line x1="658" y1="100" x2="658" y2="430" stroke="#9AA5AE" strokeWidth="1" />
          <text x="335" y="485" textAnchor="middle" fill="#B8965A" fontSize="13" fontFamily="monospace">
            MASTER SUITE · FLUTING &amp; PENDANT GRID
          </text>
        </svg>
      )}

      <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] tracking-wider text-[#C8C0B4]">
        <span>{caption}</span>
        <span>KP INTERIOR · CAD STUDY</span>
      </div>
    </div>
  );
};

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({ lang }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const activeProject = TRANSFORMATION_PROJECTS[selectedIndex] ?? TRANSFORMATION_PROJECTS[0];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const container = stageRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPct));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(4, prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(96, prev + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPos(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPos(96);
    }
  };

  const handleSelectProject = (index: number) => {
    setSelectedIndex(index);
    setSliderPos(50);
  };

  return (
    <section
      id="before-after"
      className="section-defer scroll-mt-24 bg-[#1E1D1B] py-20 text-[#FAF7F2] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#D4B883]">
              {UI_COPY.beforeAfter.kicker[lang]}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-tight text-[#FAF7F2] sm:text-4xl lg:text-[42px]">
              {UI_COPY.beforeAfter.title[lang]}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#EFE8DC]/80 sm:text-base">
              {UI_COPY.beforeAfter.subtitle[lang]}
            </p>
          </div>

          {/* Project Layout Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Before and After Layouts"
            className="flex flex-wrap gap-2"
          >
            {TRANSFORMATION_PROJECTS.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectProject(idx)}
                  className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ${
                    isSelected
                      ? 'border-[#B8965A] bg-[#B8965A] text-[#1E1D1B]'
                      : 'border-white/15 bg-white/5 text-[#EFE8DC] hover:border-[#B8965A]/60 hover:bg-white/10'
                  }`}
                >
                  {item.layoutStyle[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Comparison Stage */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Draggable Comparison Viewer */}
          <div className="lg:col-span-8">
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-white/15 bg-[#141210] shadow-2xl touch-none"
            >
              {/* AFTER Layer (Base full width) */}
              <OptimizedImage
                src={activeProject.afterImage}
                alt={activeProject.afterAlt[lang]}
                width={1200}
                height={896}
                sizes="(max-width: 1024px) 100vw, 66vw"
                draggable={false}
                className="pointer-events-none h-full w-full object-cover"
              />

              {/* BEFORE Layer (Clipped via GPU inset — zero image distortion) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                {activeProject.beforeBlueprintType ? (
                  <ArchitecturalBlueprint
                    type={activeProject.beforeBlueprintType}
                    caption={UI_COPY.beforeAfter.blueprintCaptionBefore[lang]}
                  />
                ) : (
                  <OptimizedImage
                    src={activeProject.beforeImage}
                    alt={activeProject.beforeAlt[lang]}
                    width={1200}
                    height={896}
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              {/* Corner Before / After Labels */}
              <div
                className="pointer-events-none absolute top-4 left-4 z-20 rounded-md border border-white/20 bg-[#141210]/82 px-3 py-1.5 text-xs font-semibold tracking-wider text-[#FAF7F2] backdrop-blur-sm transition-opacity duration-150"
                style={{ opacity: sliderPos < 16 ? 0.25 : 1 }}
              >
                {activeProject.beforeLabel[lang]}
              </div>
              <div
                className="pointer-events-none absolute top-4 right-4 z-20 rounded-md border border-[#B8965A]/45 bg-[#141210]/82 px-3 py-1.5 text-xs font-semibold tracking-wider text-[#E6D6B8] backdrop-blur-sm transition-opacity duration-150"
                style={{ opacity: sliderPos > 84 ? 0.25 : 1 }}
              >
                {activeProject.afterLabel[lang]}
              </div>

              {/* Vertical Divider Line + Accessible Handle */}
              <div
                role="slider"
                tabIndex={0}
                aria-label={`${activeProject.title[lang]} comparison slider`}
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(sliderPos)}
                onKeyDown={handleKeyDown}
                className="absolute top-0 bottom-0 z-30 w-0.5 -translate-x-1/2 bg-[#FAF7F2] shadow-[0_0_16px_rgba(0,0,0,0.6)] focus-visible:outline-2 focus-visible:outline-[#B8965A]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF7F2] bg-[#1E1D1B]/95 text-[#D4B883] shadow-lg transition-transform duration-150 hover:scale-105">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>
            </div>

            {/* Bottom Interaction Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#EFE8DC]/75">
              <span>{UI_COPY.beforeAfter.dragHint[lang]}</span>
              <div className="flex items-center gap-1.5">
                {[25, 50, 75].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setSliderPos(pct)}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium tabular-nums cursor-pointer transition-colors ${
                      Math.abs(sliderPos - pct) < 3
                        ? 'border-[#B8965A] bg-[#B8965A]/20 text-[#E6D6B8]'
                        : 'border-white/15 text-[#EFE8DC]/70 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Architectural Details Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#252320] p-6 sm:p-8 lg:col-span-4">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#D4B883]">
                {activeProject.spaceType[lang]}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-snug font-medium text-[#FAF7F2] sm:text-3xl">
                {activeProject.title[lang]}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#EFE8DC]/80">
                {activeProject.summary[lang]}
              </p>

              <div className="mt-7 border-t border-white/10 pt-6">
                <h4 className="text-xs font-semibold tracking-wider text-[#D4B883]">
                  {UI_COPY.beforeAfter.highlightsTitle[lang]}
                </h4>
                <ul className="mt-3.5 space-y-3">
                  {activeProject.highlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#EFE8DC]/90"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#B8965A]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <a
                href="#contact"
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#FAF7F2] px-5 py-3 text-xs font-semibold tracking-wide text-[#1E1D1B] transition-colors hover:bg-[#EFE8DC]"
              >
                {UI_COPY.nav.cta[lang]}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
