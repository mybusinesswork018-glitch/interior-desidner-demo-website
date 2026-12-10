import React from 'react';

export type DividerVariant = 'crest' | 'architectural' | 'minimal' | 'filigree';
export type DividerSurface = 'ivory' | 'champagne' | 'dark';

interface SectionDividerProps {
  variant?: DividerVariant;
  surface?: DividerSurface;
  className?: string;
}

const SURFACE_BG: Record<DividerSurface, string> = {
  ivory: 'bg-[#FAF7F2]',
  champagne: 'bg-transparent',
  dark: 'bg-[#1E1D1B]',
};

export const SectionDivider: React.FC<SectionDividerProps> = ({
  variant = 'crest',
  surface = 'ivory',
  className = '',
}) => {
  const isDark = surface === 'dark';
  const lineFadeLeft = isDark
    ? 'from-transparent via-white/15 to-[#B8965A]/55'
    : 'from-transparent via-[#1E1D1B]/12 to-[#B8965A]/45';
  const lineFadeRight = isDark
    ? 'from-transparent via-white/15 to-[#B8965A]/55'
    : 'from-transparent via-[#1E1D1B]/12 to-[#B8965A]/45';

  return (
    <div
      className={`w-full ${SURFACE_BG[surface]} ${className}`}
      aria-hidden="true"
    >
      <div className="mx-auto max-w-7xl px-6 py-3 lg:px-10">
        {variant === 'minimal' && (
          <div className="flex flex-col items-center gap-1.5 py-1">
            <div
              className={`h-px w-full bg-gradient-to-r from-transparent ${
                isDark ? 'via-[#B8965A]/40' : 'via-[#1E1D1B]/14'
              } to-transparent`}
            />
            <div className="h-px w-28 bg-gradient-to-r from-transparent via-[#B8965A]/60 to-transparent sm:w-44" />
          </div>
        )}

        {variant === 'crest' && (
          <div className="flex items-center gap-4 py-1">
            <div className={`h-px flex-1 bg-gradient-to-r ${lineFadeLeft}`} />
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rotate-45 border border-[#B8965A]/70" />
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                className="text-[#B8965A]"
              >
                <path
                  d="M12 2L20 12L12 22L4 12L12 2Z"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.75"
                />
                <path
                  d="M12 6.5L16 12L12 17.5L8 12L12 6.5Z"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.45"
                />
                <circle cx="12" cy="12" r="1.25" fill="currentColor" />
              </svg>
              <span className="h-1.5 w-1.5 rotate-45 border border-[#B8965A]/70" />
            </div>
            <div className={`h-px flex-1 bg-gradient-to-l ${lineFadeRight}`} />
          </div>
        )}

        {variant === 'architectural' && (
          <div className="flex items-center gap-3 py-1">
            <div className={`h-px flex-1 bg-gradient-to-r ${lineFadeLeft}`} />
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-px bg-[#B8965A]/45" />
              <span className="h-px w-5 bg-[#B8965A]/50" />
              <span className="h-3.5 w-px bg-[#B8965A]/75" />
              <span className="h-px w-8 bg-[#B8965A]/75" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B8965A]/80" />
              <span className="h-px w-8 bg-[#B8965A]/75" />
              <span className="h-3.5 w-px bg-[#B8965A]/75" />
              <span className="h-px w-5 bg-[#B8965A]/50" />
              <span className="h-2.5 w-px bg-[#B8965A]/45" />
            </div>
            <div className={`h-px flex-1 bg-gradient-to-l ${lineFadeRight}`} />
          </div>
        )}

        {variant === 'filigree' && (
          <div className="flex items-center gap-4 py-1">
            <div className={`h-px flex-1 bg-gradient-to-r ${lineFadeLeft}`} />
            <svg
              width="76"
              height="16"
              viewBox="0 0 76 16"
              fill="none"
              className="shrink-0 text-[#B8965A]"
            >
              <line
                x1="0"
                y1="8"
                x2="24"
                y2="8"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
              <rect
                x="26"
                y="5"
                width="6"
                height="6"
                transform="rotate(45 29 8)"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
              <path
                d="M38 2L44 8L38 14L32 8L38 2Z"
                stroke="currentColor"
                strokeWidth="1.1"
              />
              <rect
                x="44"
                y="5"
                width="6"
                height="6"
                transform="rotate(45 47 8)"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
              <line
                x1="52"
                y1="8"
                x2="76"
                y2="8"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
            </svg>
            <div className={`h-px flex-1 bg-gradient-to-l ${lineFadeRight}`} />
          </div>
        )}
      </div>
    </div>
  );
};
