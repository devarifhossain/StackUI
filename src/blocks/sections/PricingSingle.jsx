// PricingSingle — one centred plan card with guarantee row. For simple offers.
// Copy-paste ready: React only, no dependencies.
export default function PricingSingle({
  eyebrow = 'Simple pricing',
  title = 'One plan. Everything included.',
  plan = {
    name: 'Studio',
    price: 49,
    period: '/month',
    blurb: 'For freelancers and small studios shipping client work with the full block library.',
    features: ['All 800+ blocks & sections', '61 kit palettes', 'Commercial license', '3 team seats', 'Priority support (same-day)'],
    cta: { label: 'Start 14-day free trial', href: '#' },
  },
  guarantees = ['Cancel anytime', 'No credit card to trial', 'Keep your code forever'],
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-3xl px-6 py-20 text-center lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>

        <div className="relative mx-auto mt-12 max-w-lg overflow-hidden rounded-[2rem] border border-neutral-200 bg-white p-9 text-left shadow-2xl">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-500 via-fuchsia-500 to-amber-400" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-medium text-neutral-900">{plan.name}</h3>
              <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-neutral-600">{plan.blurb}</p>
            </div>
            <p className="text-right">
              <span className="text-5xl font-light tracking-tight text-neutral-900">${plan.price}</span>
              <span className="block text-sm text-neutral-500">{plan.period}, billed yearly</span>
            </p>
          </div>
          <ul className="mt-8 space-y-3 border-t border-neutral-100 pt-8">
            {plan.features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-neutral-800">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
                </span>
                {f}
              </li>
            ))}
          </ul>
          <a href={plan.cta.href} className="mt-9 block rounded-full bg-neutral-900 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-neutral-700">{plan.cta.label}</a>
        </div>

        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-600">
          {guarantees.map((g) => (
            <span key={g} className="flex items-center gap-1.5"><span className="text-emerald-600" aria-hidden="true">✓</span>{g}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
