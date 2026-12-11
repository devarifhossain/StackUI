// HeroShowcaseRail — centred hero over a scrolling rail of tilted work cards.
// Copy-paste ready: React only, no dependencies.
// NOTE: uses the `marquee-horizontal` keyframes — add them to your CSS (included below).
/*
@keyframes marquee-horizontal {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
*/
const DEFAULT_CARDS = [
  { title: 'Arcadia Hotels', tag: 'Hospitality', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80' },
  { title: 'Helios Solar', tag: 'Energy', image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80' },
  { title: 'Kite Finance', tag: 'Fintech', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80' },
  { title: 'Mono Studio', tag: 'Agency', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80' },
  { title: 'Northwind', tag: 'SaaS', image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80' },
];

export default function HeroShowcaseRail({
  eyebrow = 'Selected work 2024 — 2026',
  title = 'Recent launches, rolling by',
  description = 'A few of the 120+ sites we’ve designed and shipped. Hover to pause the rail.',
  primaryCta = { label: 'Start your project', href: '#contact' },
  cards = DEFAULT_CARDS,
  className = '',
  style,
}) {
  const doubled = [...cards, ...cards];
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-4xl px-6 pt-20 text-center lg:pt-24">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">{eyebrow}</p>
        <h1 className="mt-5 text-5xl font-light leading-[1.05] tracking-tight text-neutral-900 lg:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-neutral-600">{description}</p>
        <a href={primaryCta.href} className="mt-8 inline-block rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700">{primaryCta.label}</a>
      </div>
      <div className="overflow-hidden pb-20 pt-14 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-5 pr-5 hover:[animation-play-state:paused]" style={{ animation: 'marquee-horizontal 42s linear infinite' }}>
          {doubled.map((c, i) => (
            <a key={i} href="#work" className="group w-[300px] shrink-0 overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition-transform duration-500 hover:-rotate-1 hover:scale-[1.02]" aria-hidden={i >= cards.length}>
              <img src={c.image} alt={c.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="font-medium text-neutral-900">{c.title}</p>
                  <p className="text-xs uppercase tracking-wide text-neutral-500">{c.tag}</p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 text-neutral-900 transition-all group-hover:bg-neutral-900 group-hover:text-white" aria-hidden="true">↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
