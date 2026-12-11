// ConfettiBurst — button that pops a burst of coloured particles on click.
// Copy-paste ready: React only, no dependencies.
import { useRef, useState } from 'react';

const COLORS = ['#2563eb', '#db2777', '#f59e0b', '#059669', '#7c3aed'];

export default function ConfettiBurst({
  children = 'Celebrate',
  pieces = 26,
  onBurst,
  className = '',
  style,
}) {
  const [bursts, setBursts] = useState([]);
  const idRef = useRef(0);

  function fire() {
    const id = ++idRef.current;
    const parts = Array.from({ length: pieces }, (_, i) => {
      const angle = (i / pieces) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 70 + Math.random() * 90;
      return {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 30,
        rotate: Math.random() * 540 - 270,
        color: COLORS[i % COLORS.length],
        round: Math.random() > 0.5,
        delay: Math.random() * 60,
      };
    });
    setBursts((b) => [...b, { id, parts }]);
    onBurst?.();
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1100);
  }

  return (
    <span className={`relative inline-block ${className}`} style={style}>
      {bursts.map((burst) =>
        burst.parts.map((p, i) => (
          <span
            key={`${burst.id}-${i}`}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-20"
            style={{
              width: 8, height: p.round ? 8 : 12,
              background: p.color,
              borderRadius: p.round ? '50%' : '2px',
              '--tx': `${p.x}px`, '--ty': `${p.y}px`, '--rot': `${p.rotate}deg`,
              animation: `confettiPop 950ms cubic-bezier(.17,.84,.44,1) ${p.delay}ms both`,
            }}
          />
        ))
      )}
      <button
        type="button"
        onClick={fire}
        className="relative z-10 rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-medium text-white shadow-lg transition-all hover:bg-neutral-700 active:scale-95"
      >
        {children}
      </button>
      <style>{`@keyframes confettiPop { 0% { transform: translate(-50%,-50%) rotate(0deg) scale(1); opacity: 1; } 100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) rotate(var(--rot)) scale(.6); opacity: 0; } }`}</style>
    </span>
  );
}
