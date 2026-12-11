// TestimonialRatings — score summary with breakdown bars beside rating cards.
// Copy-paste ready: React only, no dependencies.
export default function TestimonialRatings({
  eyebrow = 'Verified ratings',
  title = '4.9 out of 5, counted properly',
  score = 4.9,
  totalReviews = 2400,
  breakdown = [
    { stars: 5, pct: 92 },
    { stars: 4, pct: 6 },
    { stars: 3, pct: 1 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
  ],
  quotes = [
    { quote: 'Fast, senior, and the site still feels hand-made two years later.', name: 'Maya Chen', initials: 'MC' },
    { quote: 'The first redesign our sales team thanked us for.', name: 'Jonas Weber', initials: 'JW' },
  ],
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8">
            <p className="text-7xl font-light tracking-tight text-neutral-900">{score.toFixed(1)}</p>
            <p className="mt-3 flex gap-0.5 text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (<svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>))}
            </p>
            <p className="mt-2 text-sm text-neutral-600">{totalReviews.toLocaleString()} verified post-launch reviews</p>
            <div className="mt-7 space-y-2.5">
              {breakdown.map((b) => (
                <div key={b.stars} className="flex items-center gap-3 text-xs text-neutral-600">
                  <span className="w-6 shrink-0 tabular-nums">{b.stars}★</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-200">
                    <span className="block h-full rounded-full bg-amber-400 transition-all duration-1000" style={{ width: `${b.pct}%` }} />
                  </span>
                  <span className="w-9 shrink-0 text-right tabular-nums">{b.pct}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {quotes.map((q) => (
              <figure key={q.name} className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <blockquote className="flex-1 text-lg font-light leading-relaxed text-neutral-900">“{q.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-neutral-100 pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white">{q.initials}</span>
                  <span className="text-sm font-medium text-neutral-900">{q.name}</span>
                  <span className="ml-auto flex gap-0.5 text-amber-500" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (<svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>))}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
