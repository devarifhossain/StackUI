// PercentLoader — full-screen counter 0→100 with a progress hairline, then calls onDone.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useState } from 'react';

export default function PercentLoader({
  duration = 1600,        // ms from 0 to 100
  title = 'Loading',
  onDone,
  className = '',
  style,
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setValue(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone?.();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, onDone]);

  return (
    <div
      className={`flex min-h-[280px] flex-col items-center justify-center bg-neutral-950 text-white ${className}`}
      style={style}
      role="status"
      aria-label={`${title} ${value}%`}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">{title}</p>
      <p className="mt-3 font-light tabular-nums" style={{ fontSize: 'clamp(3.5rem, 10vw, 7rem)', lineHeight: 1 }}>
        {value}
        <span className="text-neutral-500">%</span>
      </p>
      <div className="mt-8 h-px w-56 bg-neutral-800">
        <div className="h-full bg-white transition-[width] duration-100" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
