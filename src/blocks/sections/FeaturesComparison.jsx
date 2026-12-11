// FeaturesComparison — "Us vs. the alternatives" two-column check/X comparison.
// Copy-paste ready: React only, no dependencies.
export default function FeaturesComparison({
  eyebrow = 'Why Stack',
  title = 'The honest comparison',
  usName = 'Stack UI',
  themName = 'Typical agency',
  rows = [
    { label: 'Senior designers on your calls', us: true, them: false },
    { label: 'Live preview every week', us: true, them: false },
    { label: 'Fixed price, agreed up front', us: true, them: false },
    { label: 'Performance budget in CI', us: true, them: false },
    { label: 'You own the code & tokens', us: true, them: 'Licensed theme' },
    { label: '30-day fix window included', us: true, them: 'Billed hourly' },
    { label: 'Handover docs your team keeps', us: true, them: false },
  ],
  className = '',
  style,
}) {
  const mark = (v, us) =>
    v === true ? (
      <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${us ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-700'}`}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
      </span>
    ) : v === false ? (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-neutral-400" aria-label="Not included">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
      </span>
    ) : (
      <span className="text-sm text-neutral-500">{v}</span>
    );

  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-4xl px-6 py-20 lg:py-28">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        </div>
        <div className="mt-12 overflow-hidden rounded-3xl border border-neutral-200">
          <div className="grid grid-cols-[1.5fr_1fr_1fr] border-b border-neutral-200 text-center">
            <p className="px-5 py-5 text-left text-sm text-neutral-500">What you get</p>
            <p className="bg-neutral-900 px-4 py-5 text-base font-medium text-white">{usName}</p>
            <p className="px-4 py-5 text-base font-medium text-neutral-500">{themName}</p>
          </div>
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-[1.5fr_1fr_1fr] items-center border-b border-neutral-100 text-center last:border-0">
              <p className="px-5 py-4 text-left text-sm text-neutral-800">{r.label}</p>
              <p className="bg-neutral-50 px-4 py-4">{mark(r.us, true)}</p>
              <p className="px-4 py-4">{mark(r.them, false)}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-neutral-500">No fine print — this is the shortlist clients actually use.</p>
      </div>
    </section>
  );
}
