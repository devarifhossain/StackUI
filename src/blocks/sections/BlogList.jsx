// BlogList — indexed editorial rows: number, category, title, date, arrow.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_POSTS = [
  { title: 'The 200KB website: a field guide to boring, fast front-ends', category: 'Engineering', date: 'Dec 2, 2026', read: '8 min' },
  { title: 'Scroll stories that sell without annoying anyone', category: 'Design', date: 'Nov 18, 2026', read: '6 min' },
  { title: 'Tokens before components: the palette-first workflow', category: 'Process', date: 'Nov 4, 2026', read: '5 min' },
  { title: 'Redesigns without losing your SEO equity', category: 'Strategy', date: 'Oct 21, 2026', read: '7 min' },
  { title: 'Motion budgets: how much movement is enough?', category: 'Design', date: 'Oct 7, 2026', read: '4 min' },
];

export default function BlogList({
  eyebrow = 'Journal index',
  title = 'All articles',
  posts = DEFAULT_POSTS,
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
            <h2 className="mt-3 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          </div>
          <p className="text-sm text-neutral-500">{posts.length} articles · newest first</p>
        </div>
        <ul className="mt-12 border-t border-neutral-200">
          {posts.map((p, i) => (
            <li key={p.title}>
              <a href="#" className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-b border-neutral-200 py-6 transition-colors hover:bg-neutral-50 sm:grid-cols-[3rem_8rem_1fr_7rem_2rem] sm:px-4">
                <span className="font-mono text-xs text-neutral-400">0{i + 1}</span>
                <span className="hidden text-xs font-medium uppercase tracking-[0.18em] text-neutral-500 sm:block">{p.category}</span>
                <span className="min-w-0">
                  <span className="block text-xl font-light tracking-tight text-neutral-900 group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                  <span className="mt-1 block text-xs text-neutral-500 sm:hidden">{p.category} · {p.date} · {p.read} read</span>
                </span>
                <span className="hidden text-sm tabular-nums text-neutral-500 sm:block">{p.date}<span className="block text-xs text-neutral-400">{p.read} read</span></span>
                <span className="justify-self-end text-neutral-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-neutral-900" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
