// ProgressLoader — checklist loader: steps tick off as the bar fills, then onDone fires.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useRef, useState } from 'react';

export default function ProgressLoader({
  steps = ['Connecting', 'Loading fonts', 'Preparing experience'],
  duration = 2000,
  onDone,
  className = '',
  style,
}) {
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      // ease in-out so it feels mechanical, not playful
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setProgress(eased * 100);
      if (p < 1) raf = requestAnimationFrame(tick);
      else if (!doneRef.current) { doneRef.current = true; setTimeout(() => onDone?.(), 350); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, onDone]);

  return (
    <div className={`flex min-h-[280px] flex-col items-center justify-center bg-neutral-950 px-6 text-white ${className}`} style={style} role="status" aria-label={`Loading ${Math.round(progress)}%`}>
      <div className="w-full max-w-xs">
        <ul className="space-y-3">
          {steps.map((s, i) => {
            const done = progress >= ((i + 1) / steps.length) * 100 - 4;
            const active = !done && progress >= (i / steps.length) * 100;
            return (
              <li key={s} className="flex items-center gap-3 text-sm" style={{ color: done ? '#fff' : active ? '#d4d4d8' : '#52525b', transition: 'color .4s' }}>
                <span className="flex h-5 w-5 items-center justify-center rounded-full border text-[10px]" style={{ borderColor: done ? '#34d399' : active ? '#fff' : '#3f3f46', background: done ? '#059669' : 'transparent', color: '#fff', transition: 'all .4s' }}>
                  {done ? '✓' : active ? '…' : i + 1}
                </span>
                {s}
              </li>
            );
          })}
        </ul>
        <div className="mt-7 h-1 overflow-hidden rounded-full bg-neutral-800">
          <div className="h-full rounded-full bg-white" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-3 text-right font-mono text-xs tabular-nums text-neutral-500">{Math.round(progress)}%</p>
      </div>
    </div>
  );
}
