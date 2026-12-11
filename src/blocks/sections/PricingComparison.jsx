// PricingComparison — feature-by-plan comparison table with highlighted column.
// Copy-paste ready: React only, no dependencies.
export default function PricingComparison({
  eyebrow = 'Compare plans',
  title = 'Every feature, side by side',
  plans = [
    { name: 'Starter', price: 0, highlighted: false },
    { name: 'Studio', price: 49, highlighted: true },
    { name: 'Agency', price: 149, highlighted: false },
  ],
  rows = [
    { label: 'Pages', values: ['3', 'Unlimited', 'Unlimited'] },
    { label: 'All blocks (800+)', values: [false, true, true] },
    { label: 'Kit palettes', values: [false, true, true] },
    { label: 'Commercial license', values: [false, true, true] },
    { label: 'Team seats', values: ['1', '3', '10'] },
    { label: 'Custom kits', values: [false, false, true] },
    { label: 'Priority support', values: [false, true, true] },
    { label: 'Slack channel', values: [false, false, true] },
  ],
  footnote = 'Prices in USD. Cancel anytime — your copied code keeps working forever.',
  className = '',
  style,
}) {
  const cell = (v, highlighted) =>
    v === true ? (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mx-auto text-emerald-600" aria-label="Included"><path d="M4 12.5l5 5L20 6.5" /></svg>
    ) : v === false ? (
      <span className="text-neutral-300" aria-label="Not included">—</span>
    ) : (
      <span className={highlighted ? 'font-medium text-neutral-900' : 'text-neutral-700'}>{v}</span>
    );

  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-5xl px-6 py-20 lg:py-28">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        </div>
        <div className="mt-12 overflow-x-auto rounded-3xl border border-neutral-200">
          <table className="w-full min-w-[560px] text-center text-sm">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="px-6 py-5 text-left font-normal text-neutral-500">Feature</th>
                {plans.map((p) => (
                  <th key={p.name} className={`px-4 py-5 ${p.highlighted ? 'bg-neutral-900 text-white' : ''}`}>
                    <span className="block text-base font-medium">{p.name}</span>
                    <span className={`mt-1 block text-2xl font-light ${p.highlighted ? 'text-white' : 'text-neutral-900'}`}>
                      ${p.price}<span className={`text-xs ${p.highlighted ? 'text-neutral-400' : 'text-neutral-500'}`}>/mo</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-neutral-100 last:border-0">
                  <th className="px-6 py-4 text-left font-normal text-neutral-700">{row.label}</th>
                  {row.values.map((v, i) => (
                    <td key={i} className={`px-4 py-4 ${plans[i].highlighted ? 'bg-neutral-50 font-medium' : ''}`}>{cell(v, plans[i].highlighted)}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <td />
                {plans.map((p) => (
                  <td key={p.name} className={`px-4 py-5 ${p.highlighted ? 'bg-neutral-50' : ''}`}>
                    <a href="#" className={`inline-block rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${p.highlighted ? 'bg-neutral-900 text-white hover:bg-neutral-700' : 'border border-neutral-300 text-neutral-900 hover:border-neutral-900'}`}>
                      Choose {p.name}
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-center text-sm text-neutral-500">{footnote}</p>
      </div>
    </section>
  );
}
