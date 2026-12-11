// HeroBillboard — screen-wide typography hero: eyebrow row, giant headline, meta strip.
// Copy-paste ready: React only, no dependencies.
export default function HeroBillboard({
  eyebrowLeft = 'Stack UI',
  eyebrowRight = 'Est. 2019 — Dhaka / Berlin',
  title = 'We make brands impossible to ignore',
  highlight = 'impossible',
  description = 'Websites, identities and motion systems for companies that refuse to blend in.',
  primaryCta = { label: 'Start a project', href: '#contact' },
  meta = [
    { label: 'Currently booking', value: 'Q1 2027' },
    { label: 'Response time', value: '< 24h' },
    { label: 'From', value: '$5,000' },
  ],
  className = '',
  style,
}) {
  const size = title.length > 34 ? 'clamp(2.75rem, 8vw, 7rem)' : 'clamp(3rem, 10vw, 8.5rem)';
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : [title];
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-7xl px-6 pt-14 lg:pt-20">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{eyebrowLeft}</span>
          <span className="hidden sm:block">{eyebrowRight}</span>
        </div>
        <h1 className="mt-10 font-light leading-[0.98] tracking-tight text-neutral-900" style={{ fontSize: size }}>
          {parts.map((p, i) => (
            <span key={i}>{p}{i < parts.length - 1 && <em className="font-serif italic text-neutral-400">{highlight}</em>}</span>
          ))}
        </h1>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8 border-t border-neutral-200 pt-8">
          <p className="max-w-md text-lg leading-relaxed text-neutral-600">{description}</p>
          <a href={primaryCta.href} className="group inline-flex items-center gap-3 rounded-full bg-neutral-900 py-2 pl-7 pr-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700">
            {primaryCta.label}
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-900 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
            </span>
          </a>
        </div>
        <dl className="grid grid-cols-3 gap-6 border-t border-neutral-200 py-7">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">{m.label}</dt>
              <dd className="mt-1.5 text-lg font-light text-neutral-900 sm:text-xl">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
