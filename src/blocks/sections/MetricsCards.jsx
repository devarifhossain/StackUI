// MetricsCards — light stat cards with icons and animated count-up on view.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useRef, useState } from 'react';

function Counter({ to, start }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / 1300, 1);
      setV(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, to]);
  return <span className="tabular-nums">{v}</span>;
}

const ICONS = {
  up: 'M3 17l6-6 4 4 8-8m0 0h-5m5 0v5',
  bolt: 'M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z',
  users: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m20 0v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8M9 11a4 4 0 100-8 4 4 0 000 8z',
  star: 'M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z',
};

export default function MetricsCards({
  eyebrow = 'By the numbers',
  title = 'Proof, in four cards',
  metrics = [
    { icon: 'up', to: 212, prefix: '+', suffix: '%', label: 'Conversion lift', note: 'Median across redesign clients, 90 days post-launch.' },
    { icon: 'bolt', to: 98, suffix: '', label: 'Lighthouse score', note: 'Performance, median across 2026 launches.' },
    { icon: 'users', to: 120, suffix: '+', label: 'Sites shipped', note: 'Across 14 industries and 9 countries.' },
    { icon: 'star', to: 98, suffix: '%', label: 'Would hire again', note: 'From 2,400+ verified post-launch surveys (4.9/5 avg).' },
  ],
  className = '',
  style,
}) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <article key={m.label} className="group rounded-3xl border border-neutral-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-900 transition-colors group-hover:bg-neutral-900 group-hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[m.icon] || ICONS.star} /></svg>
              </span>
              <p className="mt-6 text-4xl font-light tracking-tight text-neutral-900">
                {m.prefix || ''}<Counter to={m.to} start={started} />{m.suffix || ''}
              </p>
              <h3 className="mt-1.5 text-sm font-medium uppercase tracking-wide text-neutral-900">{m.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{m.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
