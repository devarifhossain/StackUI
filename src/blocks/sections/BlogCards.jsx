// BlogCards — featured article left, three recent posts right.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_POSTS = [
  { title: 'The 200KB website: a field guide to boring, fast front-ends', excerpt: 'What we stopped installing, what we kept, and why our Lighthouse scores went up when the stack got smaller.', category: 'Engineering', date: 'Dec 2, 2026', read: '8 min read', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80' },
  { title: 'Scroll stories that sell without annoying', category: 'Design', date: 'Nov 18, 2026', read: '6 min read', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80' },
  { title: 'Tokens before components: the palette-first workflow', category: 'Process', date: 'Nov 4, 2026', read: '5 min read', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80' },
  { title: 'Redesigns without losing your SEO equity', category: 'Strategy', date: 'Oct 21, 2026', read: '7 min read', image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=900&q=80' },
];

export default function BlogCards({
  eyebrow = 'Journal',
  title = 'Notes from the studio',
  posts = DEFAULT_POSTS,
  className = '',
  style,
}) {
  const [featured, ...rest] = posts;
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
            <h2 className="mt-3 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          </div>
          <a href="#" className="text-sm font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600">All articles →</a>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <a href="#" className="group relative block overflow-hidden rounded-3xl">
            <img src={featured.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:aspect-auto lg:h-full" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white lg:p-9">
              <p className="flex flex-wrap gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white/70">
                <span className="rounded-full bg-white px-2.5 py-1 text-neutral-900">{featured.category}</span>
                <span className="py-1">{featured.date} · {featured.read}</span>
              </p>
              <h3 className="mt-3 max-w-lg text-2xl font-light leading-snug tracking-tight lg:text-3xl">{featured.title}</h3>
              <p className="mt-2 hidden max-w-lg text-sm leading-relaxed text-white/75 sm:block">{featured.excerpt}</p>
            </div>
          </a>

          <div className="flex flex-col gap-4">
            {rest.map((p) => (
              <a key={p.title} href="#" className="group flex flex-1 gap-5 rounded-3xl border border-neutral-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <img src={p.image} alt="" loading="lazy" className="hidden w-36 shrink-0 rounded-2xl object-cover sm:block" />
                <div className="py-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                    {p.category} · {p.date} · {p.read}
                  </p>
                  <h3 className="mt-2 text-lg font-medium leading-snug text-neutral-900 group-hover:underline group-hover:underline-offset-4">{p.title}</h3>
                  <p className="mt-2 text-sm font-medium text-neutral-900">Read article <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
