// FeaturesIconGrid — clean 3×2 icon-card grid with numbered corners.
// Copy-paste ready: React only, no dependencies.
const PATHS = {
  compass: 'M12 21a9 9 0 100-18 9 9 0 000 18zm3.5-13.5l-2 5-5 2 2-5 5-2z',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z',
  code: 'M8 6l-6 6 6 6m8-12l6 6-6 6',
  rocket: 'M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2M14 4c3-2 7-2 7-2s0 4-2 7l-8.5 8.5a2.4 2.4 0 01-3.4 0l-2-2A2.4 2.4 0 014.5 12L14 4zm-7 7a2.5 2.5 0 113.5 3.5A2.5 2.5 0 017 11z',
  heart: 'M12 20.5S3 15 3 8.8A4.8 4.8 0 0112 6a4.8 4.8 0 019 2.8C21 15 12 20.5 12 20.5z',
  refresh: 'M20 12a8 8 0 11-2.3-5.6M20 3v5h-5',
};

export default function FeaturesIconGrid({
  eyebrow = 'Services',
  title = 'Everything included, nothing you don’t need',
  features = [
    { icon: 'compass', title: 'Strategy', description: 'Positioning, messaging and a roadmap tied to revenue — before a single pixel.' },
    { icon: 'pen', title: 'Brand & web design', description: 'Identity systems and marketing sites designed as one.' },
    { icon: 'code', title: 'Development', description: 'React builds your future team will thank you for.' },
    { icon: 'rocket', title: 'Launch & growth', description: 'Analytics, A/B tests and a 90-day optimisation plan.' },
    { icon: 'heart', title: 'Care plans', description: 'Hosting, updates, backups and a human on chat.' },
    { icon: 'refresh', title: 'Redesigns', description: 'We rebuild legacy sites without losing your SEO equity.' },
  ],
  className = '',
  style,
}) {
  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <article key={f.title} className="group relative bg-white p-8 transition-colors duration-300 hover:bg-neutral-900">
              <span className="absolute right-6 top-6 font-mono text-xs text-neutral-300 transition-colors group-hover:text-neutral-600">0{i + 1}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 text-neutral-900 transition-colors group-hover:border-white/20 group-hover:text-white">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[f.icon] || PATHS.compass} /></svg>
              </span>
              <h3 className="mt-6 text-lg font-medium text-neutral-900 transition-colors group-hover:text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 transition-colors group-hover:text-neutral-300">{f.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
