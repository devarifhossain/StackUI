// MetricsBand — dark stat band with count-up numbers triggered on scroll into view.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useRef, useState } from 'react';

function Counter({ to, suffix = '', duration = 1400, start }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setValue(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, to, duration]);
  return <span className="tabular-nums">{value}{suffix}</span>;
}

export default function MetricsBand({
  eyebrow = 'Results',
  title = 'Numbers our clients actually check',
  metrics = [
    { to: 120, suffix: '+', label: 'Sites shipped' },
    { to: 212, prefix: '+', suffix: '%', label: 'Avg. conversion lift' },
    { to: 98, suffix: '', label: 'Avg. Lighthouse score' },
    { to: 14, suffix: '', label: 'International awards' },
  ],
  className = '',
  style,
}) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`bg-neutral-950 text-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">{eyebrow}</p>
            <h2 className="mt-3 max-w-xl text-3xl font-light tracking-tight lg:text-4xl">{title}</h2>
          </div>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="border-t border-white/15 pt-6">
              <dd className="text-5xl font-light tracking-tight lg:text-6xl">
                {m.prefix || ''}<Counter to={m.to} start={started} />{m.suffix || ''}
              </dd>
              <dt className="mt-2.5 text-xs font-medium uppercase tracking-[0.18em] text-neutral-400">{m.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
