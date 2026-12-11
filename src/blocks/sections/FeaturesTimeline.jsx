// FeaturesTimeline — vertical process timeline with week markers on a spine.
// Copy-paste ready: React only, no dependencies.
export default function FeaturesTimeline({
  eyebrow = 'Process',
  title = 'From brief to launch in five weeks',
  steps = [
    { when: 'Week 1', title: 'Discover', description: 'One workshop, analytics teardown, and message hierarchy. You leave with a sitemap and fixed price.' },
    { when: 'Week 2', title: 'Design', description: 'Homepage first, live in the browser. Weekly previews — you comment on the real page, not a PDF.' },
    { when: 'Weeks 3–4', title: 'Build', description: 'Sections become components, tokens become a system. Performance budget enforced in CI from day one.' },
    { when: 'Week 5', title: 'Launch & measure', description: 'Migration, redirects, analytics and the dashboard we agreed on. Then 30 days of fixes, included.' },
  ],
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        <ol className="relative mt-16 space-y-0 border-l border-neutral-200 pl-0 lg:ml-40">
          {steps.map((s, i) => (
            <li key={s.title} className="group relative grid gap-3 pb-14 pl-10 last:pb-0 lg:grid-cols-[10rem_1fr] lg:gap-8 lg:pl-12">
              <span aria-hidden="true" className="absolute -left-[7px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-neutral-900 bg-white transition-colors group-hover:bg-neutral-900" />
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 lg:absolute lg:-left-40 lg:top-1 lg:w-32 lg:text-right">{s.when}</p>
              <div>
                <h3 className="text-2xl font-light tracking-tight text-neutral-900">
                  <span className="mr-3 font-mono text-sm text-neutral-400">0{i + 1}</span>{s.title}
                </h3>
                <p className="mt-2 max-w-xl leading-relaxed text-neutral-600">{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
