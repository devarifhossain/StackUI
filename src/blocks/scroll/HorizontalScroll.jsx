// HorizontalScroll — vertical scroll drives a horizontal panel rail (sticky scrub).
// Copy-paste ready: React only, no dependencies.
import { useEffect, useRef, useState } from 'react';

export default function HorizontalScroll({
  eyebrow = 'Selected work',
  title = 'Scroll sideways',
  panels = [
    { title: 'Arcadia Hotels', tag: 'Hospitality · +212% bookings', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Helios Solar', tag: 'Energy · Brand + site', image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Kite Finance', tag: 'Fintech · Product site', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80' },
    { title: 'Mono Studio', tag: 'Agency · Portfolio', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80' },
  ],
  panelHeight = '70vh',
  className = '',
  style,
}) {
  const outerRef = useRef(null);
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf;
    const update = () => {
      const el = outerRef.current;
      const track = trackRef.current;
      if (!el || !track) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;
      setProgress(p);
      const visible = track.parentElement?.clientWidth || track.clientWidth;
      const maxX = Math.max(track.offsetWidth - visible, 0);
      track.style.transform = `translateX(${-p * maxX}px)`;
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={outerRef} className={`relative bg-neutral-950 ${className}`} style={{ height: '320vh', ...style }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-10">
        <div className="mx-auto flex w-full max-w-6xl items-end justify-between px-6 text-white">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">{eyebrow}</p>
            <h2 className="mt-3 text-4xl font-light tracking-tight lg:text-5xl">{title}</h2>
          </div>
          <p className="hidden text-sm tabular-nums text-neutral-400 sm:block">{Math.round(progress * 100)}%</p>
        </div>
        <div className="mt-10 overflow-hidden pl-6 lg:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          <div ref={trackRef} className="flex w-max gap-5 pr-6 will-change-transform">
            {panels.map((p, i) => (
              <figure key={p.title} className="group relative w-[min(78vw,560px)] shrink-0 overflow-hidden rounded-3xl">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full object-cover" style={{ height: panelHeight }} />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <p className="font-mono text-xs text-white/60">0{i + 1} / 0{panels.length}</p>
                  <p className="mt-1.5 text-2xl font-light tracking-tight">{p.title}</p>
                  <p className="mt-1 text-sm text-white/70">{p.tag}</p>
                </figcaption>
              </figure>
            ))}
            <div className="flex w-[240px] shrink-0 items-center justify-center">
              <a href="#work" className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10">All work →</a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 h-px w-full max-w-6xl px-6">
          <div className="h-px bg-neutral-800"><div className="h-full bg-white transition-[width] duration-150" style={{ width: `${progress * 100}%` }} /></div>
        </div>
      </div>
    </section>
  );
}
