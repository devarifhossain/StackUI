// TestimonialMarquee — two counter-scrolling rows of quote cards. Hover pauses.
// Copy-paste ready: React only, no dependencies.
// NOTE: uses the `marquee-horizontal` keyframes — add them to your CSS (included below).
/*
@keyframes marquee-horizontal {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes marquee-horizontal-reverse {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}
*/
function Row({ items, reverse = false, speed = 46 }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <div
        className="group flex w-max gap-4 pr-4 hover:[animation-play-state:paused]"
        style={{
          animation: `${reverse ? 'marquee-horizontal-reverse' : 'marquee-horizontal'} ${speed}s linear infinite`,
        }}
      >
        {doubled.map((t, i) => (
          <figure
            key={i}
            className="w-[340px] shrink-0 rounded-3xl border border-neutral-200 bg-white p-6"
            aria-hidden={i >= items.length}
          >
            <div className="flex gap-1 text-amber-500" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, s) => (
                <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
                </svg>
              ))}
            </div>
            <blockquote className="mt-4 text-sm leading-relaxed text-neutral-700">“{t.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white">
                {t.name.split(' ').map((n) => n[0]).join('')}
              </span>
              <span>
                <span className="block text-sm font-medium text-neutral-900">{t.name}</span>
                <span className="block text-xs text-neutral-500">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function TestimonialMarquee({
  eyebrow = 'Loved by teams',
  title = 'Don’t take our word for it',
  testimonials = [
    { quote: 'We rebuilt our marketing site in a weekend. The blocks just fit together.', name: 'Maya Chen', role: 'Head of Growth, Northwind' },
    { quote: 'The first component library our clients actually compliment.', name: 'Jonas Weber', role: 'Founder, Studio Weber' },
    { quote: 'Copy, paste, ship. Our Lighthouse scores went up, not down.', name: 'Priya Nair', role: 'Frontend Lead, Helios' },
    { quote: 'Motion that feels expensive without costing performance.', name: 'Tomás Rivera', role: 'Designer, Arcadia' },
    { quote: 'It reads like our own design system — because now it is.', name: 'Sara Lindqvist', role: 'Brand Director, Kite' },
    { quote: 'The sticky-stack section alone won us two clients.', name: 'David Okafor', role: 'Partner, Mono' },
  ],
  className = '',
  style,
}) {
  const half = Math.ceil(testimonials.length / 2);
  return (
    <section className={`overflow-hidden bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 pt-20 text-center lg:pt-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
      </div>
      <div className="mt-12 space-y-4 pb-20 lg:pb-28 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <Row items={testimonials.slice(0, half)} />
        <Row items={testimonials.slice(half)} reverse />
      </div>
    </section>
  );
}
