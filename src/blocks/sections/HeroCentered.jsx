// HeroCentered — centred statement hero with avatar stack, dual CTAs and logo row.
// Copy-paste ready: React only, no dependencies.
export default function HeroCentered({
  eyebrow = 'New — Booking v2 is live',
  title = 'Everything your team needs to ship faster',
  highlight = 'faster',
  description = 'One workspace for docs, roadmaps and launches. Set up in minutes, loved by teams of every size.',
  primaryCta = { label: 'Start free', href: '#contact' },
  secondaryCta = { label: 'Watch demo · 2 min', href: '#work' },
  avatars = ['MC', 'JW', 'PN', 'TR', 'SL'],
  rating = '4.9/5 from 2,400+ reviews',
  logos = ['Northwind', 'Arcadia', 'Helios', 'Kite', 'Mono'],
  className = '',
  style,
}) {
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : [title];
  return (
    <section className={`relative overflow-hidden bg-white ${className}`} style={style}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-neutral-100 to-transparent" />
      <div className="relative mx-auto max-w-4xl px-6 py-20 text-center lg:py-28">
        <a href="#" className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-sm transition-colors hover:border-neutral-400">
          <span className="rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">New</span>
          {eyebrow.replace(/^New\s*—\s*/, '')}
          <span aria-hidden="true">→</span>
        </a>
        <h1 className="mx-auto mt-7 max-w-3xl text-5xl font-light leading-[1.05] tracking-tight text-neutral-900 lg:text-[4.25rem]">
          {parts.map((p, i) => (
            <span key={i}>{p}{i < parts.length - 1 && <em className="bg-gradient-to-r from-blue-600 to-fuchsia-500 bg-clip-text font-serif italic text-transparent">{highlight}</em>}</span>
          ))}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-600">{description}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href={primaryCta.href} className="rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-medium text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-neutral-700">{primaryCta.label}</a>
          <a href={secondaryCta.href} className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900">
            <span aria-hidden="true">▶</span> {secondaryCta.label}
          </a>
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <span className="flex -space-x-2.5">
            {avatars.map((a) => (
              <span key={a} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-neutral-900 text-[10px] font-semibold text-white">{a}</span>
            ))}
          </span>
          <span className="flex text-amber-500" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (<svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>))}
          </span>
          <span className="text-sm text-neutral-600">{rating}</span>
        </div>
        <p className="mt-4 text-xs text-neutral-500">No credit card required · Free 14-day trial</p>
      </div>
      <div className="relative border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-6 py-7">
          {logos.map((l) => (<span key={l} className="text-sm font-semibold uppercase tracking-widest text-neutral-400">{l}</span>))}
        </div>
      </div>
    </section>
  );
}
