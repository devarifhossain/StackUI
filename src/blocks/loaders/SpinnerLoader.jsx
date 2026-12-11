// SpinnerLoader — double-ring spinner with pulsing centre dot and cycling status words.
// Copy-paste ready: React only, no dependencies.
// NOTE: uses `spin` keyframes from Tailwind's default scale (animate-spin) — no extra CSS needed.
import { useEffect, useState } from 'react';

export default function SpinnerLoader({
  words = ['Loading', 'Preparing assets', 'Almost there'],
  interval = 900,
  className = '',
  style,
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <div className={`flex min-h-[280px] flex-col items-center justify-center bg-neutral-950 text-white ${className}`} style={style} role="status" aria-label="Loading">
      <div className="relative h-20 w-20">
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-white/15 border-t-white" style={{ animationDuration: '1.1s' }} />
        <span className="absolute inset-3 animate-spin rounded-full border-2 border-white/10 border-b-white/70" style={{ animationDuration: '1.8s', animationDirection: 'reverse' }} />
        <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-white" />
      </div>
      <p key={index} className="mt-7 text-sm text-neutral-400" style={{ animation: 'fadeInOpacity .5s ease both' }}>
        {words[index]}<span className="animate-pulse">…</span>
      </p>
      <style>{`@keyframes fadeInOpacity { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }`}</style>
    </div>
  );
}
