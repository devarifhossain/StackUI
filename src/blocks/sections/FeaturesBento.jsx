// FeaturesBento — bento grid of feature cards with one wide media card.
// Copy-paste ready: React only, no dependencies.
const ICONS = {
  bolt: 'M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z',
  shield: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z',
  chart: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
  sparkles: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z',
  layers: 'M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5M3 17l9 5 9-5',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zm-9-9h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z',
};

export default function FeaturesBento({
  eyebrow = 'Capabilities',
  title = 'Everything a launch needs',
  description = 'Strategy, design, motion and engineering — one senior team, no hand-offs.',
  features = [
    { icon: 'bolt', title: 'Fast by default', description: 'Sub-second loads and 95+ Lighthouse scores on every build.', span: 'wide' },
    { icon: 'shield', title: 'Secure & accessible', description: 'WCAG-minded, tested with real screen readers.' },
    { icon: 'chart', title: 'Built to convert', description: 'Every section earns its place against a metric.' },
    { icon: 'sparkles', title: 'Motion with meaning', description: 'Scroll stories that guide attention, never decoration for its own sake.' },
    { icon: 'layers', title: 'A system, not pages', description: 'Tokens, type and components your team can extend for years.', span: 'wide' },
    { icon: 'globe', title: 'Global-ready', description: 'i18n, RTL and localised imagery out of the box.' },
  ],
  className = '',
  style,
}) {
  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          <p className="max-w-sm text-base leading-relaxed text-neutral-600">{description}</p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <article
              key={f.title}
              className={`group rounded-3xl border border-neutral-200 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${
                f.span === 'wide' ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-900 text-white transition-transform duration-500 group-hover:scale-110">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={ICONS[f.icon] || ICONS.sparkles} />
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-medium text-neutral-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
