import React from 'react';

interface LogoProps {
  /** Use 'light' on light backgrounds, 'dark' on dark backgrounds, or 'auto' to adapt to theme */
  variant?: 'light' | 'dark' | 'auto';
  className?: string;
  showTagline?: boolean;
}

/**
 * Original TECHNO FLORA inline SVG logo:
 * A 12-petal sunflower whose petals represent photovoltaic solar panels,
 * paired with the TECHNO FLORA wordmark.
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'auto',
  className = 'h-10 w-auto',
  showTagline = true,
}) => {
  const petalAngles = Array.from({ length: 12 }, (_, idx) => idx * 30);

  const isForcedDark = variant === 'dark';
  const isForcedLight = variant === 'light';

  const wordmarkClass = isForcedDark
    ? 'fill-[#F8FAF7]'
    : isForcedLight
      ? 'fill-[#102A43]'
      : 'fill-[#102A43] dark:fill-[#F8FAF7]';

  const submarkClass = isForcedDark
    ? 'fill-[#DDEBDD]'
    : isForcedLight
      ? 'fill-[#123C2F]'
      : 'fill-[#123C2F] dark:fill-[#DDEBDD]';

  return (
    <svg
      viewBox="0 0 248 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="TECHNO FLORA"
    >
      {/* 12 solar-panel petals arranged as a sunflower */}
      <g transform="translate(26 26)">
        {petalAngles.map((angle, index) => {
          const isAccent = index % 2 === 1;
          const petalFillClass = isForcedDark
            ? isAccent
              ? 'fill-[#F28C28]'
              : 'fill-[#FFC928]'
            : isForcedLight
              ? isAccent
                ? 'fill-[#102A43]'
                : 'fill-[#123C2F]'
              : isAccent
                ? 'fill-[#102A43] dark:fill-[#F28C28]'
                : 'fill-[#123C2F] dark:fill-[#FFC928]';

          const gridStrokeClass = isForcedDark
            ? 'stroke-[#102A43]/60'
            : isForcedLight
              ? 'stroke-[#FFC928]/70'
              : 'stroke-[#FFC928]/70 dark:stroke-[#102A43]/60';

          return (
            <g key={angle} transform={`rotate(${angle})`}>
              <path
                d="M0 -22.5 C3.7 -17.8 3.7 -10.5 0 -7.5 C-3.7 -10.5 -3.7 -17.8 0 -22.5Z"
                className={petalFillClass}
              />
              {/* Subtle PV cell busbar inside each solar petal */}
              <line
                x1="0"
                y1="-20"
                x2="0"
                y2="-10"
                strokeWidth="0.7"
                className={gridStrokeClass}
              />
            </g>
          );
        })}

        {/* Solar hub core */}
        <circle
          r="7.2"
          className={
            isForcedDark
              ? 'fill-[#102A43] stroke-[#FFC928]'
              : isForcedLight
                ? 'fill-[#FFC928] stroke-[#123C2F]'
                : 'fill-[#FFC928] stroke-[#123C2F] dark:fill-[#102A43] dark:stroke-[#FFC928]'
          }
          strokeWidth="1.4"
        />
        <circle
          r="2.8"
          className={
            isForcedDark
              ? 'fill-[#FFC928]'
              : isForcedLight
                ? 'fill-[#F28C28]'
                : 'fill-[#F28C28] dark:fill-[#FFC928]'
          }
        />
      </g>

      {/* Wordmark (kept in Latin brand script per TECHNO FLORA identity) */}
      <text
        x="60"
        y={showTagline ? '26' : '32'}
        fontFamily="Outfit, Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="19"
        letterSpacing="1.5"
        className={wordmarkClass}
      >
        TECHNO FLORA
      </text>

      {showTagline && (
        <text
          x="61"
          y="40"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
          fontSize="9"
          letterSpacing="2.3"
          className={submarkClass}
        >
          SMART FLOWER
        </text>
      )}
    </svg>
  );
};
