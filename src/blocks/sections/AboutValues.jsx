// AboutValues — studio values as numbered editorial rows with a side image.
// Copy-paste ready: React only, no dependencies.
export default function AboutValues({
  eyebrow = 'What we believe',
  title = 'Four values we check every Friday',
  image = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
  values = [
    { title: 'Taste is a feature', description: 'Speed and SEO matter, but the feeling people remember is craft. We budget time for the last 5% — because it’s the 95% people see.' },
    { title: 'Say no early', description: 'We decline work that needs juniors-on-rails. Fewer, better projects beat a full pipeline and tired people.' },
    { title: 'Ship boring tech', description: 'Proven stacks, semantic HTML, documented tokens. Novelty goes in the interaction layer, never in the foundation.' },
    { title: 'Clients keep everything', description: 'Code, tokens, docs, domains. If we vanished tomorrow, your site would run for a decade. That’s the deal.' },
  ],
  className = '',
  style,
}) {
  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.2fr] lg:py-28">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light leading-tight tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          <img src={image} alt="" loading="lazy" className="mt-9 aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
        <ol className="self-center">
          {values.map((v, i) => (
            <li key={v.title} className="group flex gap-6 border-t border-neutral-200 py-7 first:border-t-0 first:pt-0 lg:first:pt-7">
              <span className="font-mono text-sm text-neutral-400 transition-colors group-hover:text-neutral-900">0{i + 1}</span>
              <div>
                <h3 className="text-2xl font-light tracking-tight text-neutral-900">{v.title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-neutral-600">{v.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
