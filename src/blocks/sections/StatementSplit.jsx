// StatementSplit — oversized statement left, supporting copy + CTA right, hairline between.
// Copy-paste ready: React only, no dependencies.
export default function StatementSplit({
  eyebrow = 'Our position',
  statement = 'Most websites are brochures with a search bar. Yours should be a salesperson.',
  highlight = 'salesperson.',
  body = 'Every section earns its place against a job: orient, prove, persuade, convert. If a block can’t name its job, it doesn’t ship — that restraint is why our sites feel inevitable.',
  cta = { label: 'See the proof', href: '#work' },
  meta = [
    { value: '212%', label: 'Median lift' },
    { value: '0.4s', label: 'Median LCP' },
  ],
  className = '',
  style,
}) {
  const parts = highlight && statement.includes(highlight) ? statement.split(highlight) : [statement];
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-0 lg:py-28">
        <div className="lg:border-r lg:border-neutral-200 lg:pr-14">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-6 text-4xl font-light leading-[1.15] tracking-tight text-neutral-900 lg:text-[3.4rem]">
            {parts.map((p, i) => (
              <span key={i}>{p}{i < parts.length - 1 && <em className="font-serif italic text-neutral-400">{highlight}</em>}</span>
            ))}
          </h2>
        </div>
        <div className="flex flex-col justify-end lg:pl-14">
          <p className="leading-relaxed text-neutral-600">{body}</p>
          <div className="mt-8 flex items-center gap-10 border-t border-neutral-200 pt-7">
            {meta.map((m) => (
              <div key={m.label}>
                <p className="text-3xl font-light text-neutral-900">{m.value}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-neutral-500">{m.label}</p>
              </div>
            ))}
            <a href={cta.href} className="ml-auto inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700">
              {cta.label} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
