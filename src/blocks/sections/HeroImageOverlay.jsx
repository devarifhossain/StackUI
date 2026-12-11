// HeroImageOverlay — full-bleed photo hero, dark scrim, statement bottom-left with parallax-free shrink on scroll.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useRef, useState } from 'react';

export default function HeroImageOverlay({
  eyebrow = 'Coastal Collection — 2026',
  title = 'Homes that breathe with the sea',
  description = 'Hand-finished villas along the Algarve coast. Private viewings now booking for spring.',
  primaryCta = { label: 'Book a viewing', href: '#contact' },
  secondaryCta = { label: 'Explore homes', href: '#work' },
  image = 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=80',
  className = '',
  style,
}) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1.12);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScale(1.12 + Math.min(y / 2500, 0.1));
      if (ref.current) ref.current.style.opacity = String(Math.max(1 - y / 900, 0.25));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={ref} className={`relative flex min-h-[88vh] items-end overflow-hidden bg-neutral-950 text-white ${className}`} style={style}>
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out" style={{ transform: `scale(${scale})` }} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-40 lg:pb-20">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/70">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-5xl font-light leading-[1.02] tracking-tight lg:text-7xl">{title}</h1>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-md text-lg leading-relaxed text-white/80">{description}</p>
          <div className="flex flex-wrap gap-3">
            <a href={primaryCta.href} className="rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200">{primaryCta.label}</a>
            <a href={secondaryCta.href} className="rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-white backdrop-blur transition-colors hover:border-white hover:bg-white/10">{secondaryCta.label}</a>
          </div>
        </div>
      </div>
      <p className="absolute right-6 top-24 hidden text-xs uppercase tracking-widest text-white/60 lg:block" style={{ writingMode: 'vertical-rl' }}>Scroll to explore ↓</p>
    </section>
  );
}
