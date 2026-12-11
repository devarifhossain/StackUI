// AboutSplit — sticky portrait left, scrolling story blocks right.
// Copy-paste ready: React only, no dependencies.
export default function AboutSplit({
  eyebrow = 'Our story',
  title = 'A studio built on saying no',
  image = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
  caption = 'The Stack team, Dhaka residency — spring 2026',
  blocks = [
    { heading: 'We started with three people and one rule', body: 'No checkout pages until the story works. That constraint forced every early site to earn its scroll — and clients noticed. Within a year we had a waitlist.' },
    { heading: 'Then we hired for taste', body: 'Every designer and engineer on the team ships something personal — a font, a tool, a tiny game. The portfolio is the recruiting strategy.' },
    { heading: 'Now we’re twelve, deliberately', body: 'We turn down anything that doesn’t need senior hands. That keeps the work small, fast and — our clients’ word — inevitable.' },
  ],
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.1fr] lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light leading-tight tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          <figure className="mt-9">
            <img src={image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
            <figcaption className="mt-3 text-sm text-neutral-500">{caption}</figcaption>
          </figure>
        </div>
        <div className="space-y-12 lg:pt-24">
          {blocks.map((b, i) => (
            <article key={b.heading} className="border-t border-neutral-200 pt-8">
              <p className="font-mono text-xs text-neutral-400">0{i + 1}</p>
              <h3 className="mt-3 text-2xl font-light tracking-tight text-neutral-900">{b.heading}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-neutral-600">{b.body}</p>
            </article>
          ))}
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700">
            Work with us <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
