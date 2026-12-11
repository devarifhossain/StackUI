// HeroSplit — big statement left, visual card right, logo strip below.
// Copy-paste ready: React only, no dependencies. Uses AppearOnScroll if you installed it —
// to keep this file standalone the reveal is built in.
import { useEffect, useRef, useState } from 'react';

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        filter: visible ? 'blur(0px)' : 'blur(6px)',
        transition: `all .9s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function HeroSplit({
  eyebrow = 'Stack UI',
  title = 'Websites that feel inevitable.',
  highlight = 'inevitable.',
  description = 'A small studio building fast, cinematic marketing sites for ambitious brands — design, motion and code under one roof.',
  primaryCta = { label: 'Start a project', href: '#contact' },
  secondaryCta = { label: 'See the work', href: '#work' },
  stats = [
    { value: '120+', label: 'Sites shipped' },
    { value: '14', label: 'Design awards' },
    { value: '98', label: 'Avg. Lighthouse' },
  ],
  logos = ['Northwind', 'Arcadia', 'Helios', 'Kite', 'Mono', 'Vertex'],
  image = 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80',
  className = '',
  style,
}) {
  const displayTitle = highlight && title.includes(highlight)
    ? title.split(highlight).join(`__HL__`)
    : title;
  return (
    <section className={`relative overflow-hidden bg-white ${className}`} style={style}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium uppercase tracking-widest text-neutral-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-5xl font-light leading-[1.05] tracking-tight text-neutral-900 lg:text-6xl">
              {displayTitle.split('__HL__').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <em className="font-serif italic text-neutral-500">{highlight}</em>}
                </span>
              ))}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-600">{description}</p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={primaryCta.href} className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700">
                {primaryCta.label}
              </a>
              <a href={secondaryCta.href} className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900">
                {secondaryCta.label}
              </a>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <dl className="mt-12 flex gap-10 border-t border-neutral-200 pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-light text-neutral-900">{s.value}</dd>
                  <dd className="mt-1 text-xs uppercase tracking-widest text-neutral-500">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={250}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img src={image} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-xl">
              <p className="text-sm font-medium text-neutral-900">Latest launch</p>
              <p className="text-sm text-neutral-500">Arcadia Hotels — +212% bookings</p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-10 gap-y-4 px-6 py-6">
          {logos.map((logo) => (
            <span key={logo} className="text-sm font-semibold uppercase tracking-widest text-neutral-400">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
