// WordsLoader — scrambles through words, then exits upward. Calls onDone when finished.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useState } from 'react';

export default function WordsLoader({
  words = ['Design', 'Motion', 'Code', 'Stack'],
  interval = 450,         // ms per word
  onDone,
  className = '',
  style,
}) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => {
        if (i >= words.length - 1) {
          clearInterval(t);
          setLeaving(true);
          setTimeout(() => onDone?.(), 650);
          return i;
        }
        return i + 1;
      });
    }, interval);
    return () => clearInterval(t);
  }, [words.length, interval, onDone]);

  return (
    <div
      className={`flex min-h-[280px] flex-col items-center justify-center overflow-hidden bg-neutral-950 text-white ${className}`}
      style={style}
      role="status"
    >
      <div
        className="text-center transition-all duration-500"
        style={{
          opacity: leaving ? 0 : 1,
          transform: leaving ? 'translateY(-110%)' : 'translateY(0)',
        }}
      >
        <div className="h-[1.2em] overflow-hidden" style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', lineHeight: 1.1 }}>
          <div
            className="flex flex-col transition-transform duration-500 ease-out"
            style={{ transform: `translateY(${-index * 1.1}em)` }}
          >
            {words.map((w) => (
              <span key={w} className="font-light">{w}</span>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-6 h-px w-40 bg-neutral-800">
          <div
            className="h-full bg-white transition-all duration-500"
            style={{ width: `${((index + 1) / words.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
