import type { CSSProperties } from 'react';

const FLAKE_COUNT = 48;

// Deterministic pseudo-random so the server output is stable between renders.
function seeded(index: number, salt: number): number {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const flakes = Array.from({ length: FLAKE_COUNT }, (_, index) => {
  const size = 2 + seeded(index, 1) * 5;
  return {
    left: `${seeded(index, 2) * 100}%`,
    width: `${size}px`,
    height: `${size}px`,
    opacity: 0.35 + seeded(index, 3) * 0.55,
    animationDuration: `${9 + seeded(index, 4) * 12}s`,
    animationDelay: `-${seeded(index, 5) * 20}s`,
    '--snow-drift': `${(seeded(index, 6) - 0.5) * 120}px`,
  } as CSSProperties;
});

/** Decorative falling snow, hidden from assistive tech and when reduced motion is requested. */
export default function Snowfall() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {flakes.map((style, index) => (
        <span key={index} className="snowflake" style={style} />
      ))}
    </div>
  );
}
