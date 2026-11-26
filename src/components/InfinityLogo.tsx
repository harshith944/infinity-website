import React, { useId } from 'react';

interface InfinityLogoProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

export const InfinityLogo: React.FC<InfinityLogoProps> = ({
  className = '',
  size = 46,
  animated = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const mainGradId = `inf-main-${uid}`;
  const bevelGradId = `inf-bevel-${uid}`;
  const highlightGradId = `inf-hi-${uid}`;
  const overGradId = `inf-over-${uid}`;
  const glowId = `inf-glow-${uid}`;

  // High-precision balanced infinity path on a 120x64 architectural grid
  const fullPath =
    'M34 14C21.8 14 12 22.1 12 32C12 41.9 21.8 50 34 50C46.8 50 54.4 39.2 60 32C65.6 24.8 73.2 14 86 14C98.2 14 108 22.1 108 32C108 41.9 98.2 50 86 50C73.2 50 65.6 39.2 60 32C54.4 24.8 46.8 14 34 14Z';

  // Upper-left to lower-right crossover segment drawn over the opposite strand for genuine 3D ribbon weave
  const overPassPath = 'M48.8 19.6C53.6 23.2 57.1 28.2 60 32C62.9 35.8 66.4 40.8 71.2 44.4';

  return (
    <svg
      width={size}
      height={Math.round(size * (64 / 120))}
      viewBox="0 0 120 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={mainGradId} x1="10" y1="32" x2="110" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="28%" stopColor="#38BDF8" />
          <stop offset="52%" stopColor="#6366F1" />
          <stop offset="78%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>

        <linearGradient id={bevelGradId} x1="12" y1="12" x2="108" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0C4A6E" />
          <stop offset="50%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#082F49" />
        </linearGradient>

        <linearGradient id={highlightGradId} x1="12" y1="14" x2="108" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#BAE6FD" stopOpacity="0.55" />
          <stop offset="68%" stopColor="#FDE68A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id={overGradId} x1="48" y1="20" x2="72" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>

        <filter id={glowId} x="-18%" y="-28%" width="136%" height="156%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft luminous outer aura */}
      <path
        d={fullPath}
        stroke={`url(#${mainGradId})`}
        strokeOpacity="0.34"
        strokeWidth="12.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${glowId})`}
      />

      {/* Sculpted dark metallic bevel backing for crisp 3D depth */}
      <path
        d={fullPath}
        stroke={`url(#${bevelGradId})`}
        strokeWidth="10.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Primary precision electric-blue & violet metallic ribbon */}
      <path
        d={fullPath}
        stroke={`url(#${mainGradId})`}
        strokeWidth="7.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Crisp 3D weave depth shadow under the top crossover strand */}
      <path
        d={overPassPath}
        stroke="#020617"
        strokeOpacity="0.65"
        strokeWidth="11.2"
        strokeLinecap="round"
      />

      {/* Overlapping upper crossover strand for authentic 3D Möbius dimensionality */}
      <path
        d={overPassPath}
        stroke={`url(#${overGradId})`}
        strokeWidth="7.4"
        strokeLinecap="round"
      />

      {/* Razor-sharp inner specular glass filament */}
      <path
        d={fullPath}
        stroke={`url(#${highlightGradId})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={animated ? '34 96' : undefined}
        className={animated ? 'animate-dash-flow' : undefined}
      />

      {/* Subtle top specular gleam on crossover */}
      <path
        d={overPassPath}
        stroke="#F0F9FF"
        strokeOpacity="0.88"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
};
