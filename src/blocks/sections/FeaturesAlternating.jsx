// FeaturesAlternating — alternating split rows: media / copy, copy / media.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_ROWS = [
  { eyebrow: 'Design', title: 'Brief to beautiful in days, not months', description: 'A senior design team, a shared library of proven sections, and zero handoff meetings. You review real pages, not mockups.', points: ['Live previews from day one', 'Design tokens you keep forever'], image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80' },
  { eyebrow: 'Engineering', title: 'Fast, accessible, boringly reliable', description: 'Semantic HTML, keyboard-first interactions and budgets we actually enforce: under 200KB of JS on content pages.', points: ['95+ Lighthouse, guaranteed', 'WCAG 2.2 AA patterns built in'], image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80' },
];

export default function FeaturesAlternating({
  eyebrow = 'How we work',
  title = 'Two crafts, one team',
  rows = DEFAULT_ROWS,
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        <div className="mt-16 space-y-24">
          {rows.map((row, i) => (
            <div key={row.title} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <div className="overflow-hidden rounded-3xl">
                <img src={row.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{row.eyebrow}</p>
                <h3 className="mt-3 text-3xl font-light tracking-tight text-neutral-900 lg:text-4xl">{row.title}</h3>
                <p className="mt-4 leading-relaxed text-neutral-600">{row.description}</p>
                <ul className="mt-6 space-y-3">
                  {row.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-neutral-800">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-white">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
