// ProductCollection — shop-by-category tiles with item counts and hover zoom.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_CATEGORIES = [
  { name: 'Knitwear', count: 24, image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=900&q=80' },
  { name: 'Bags & Totes', count: 18, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80' },
  { name: 'Watches', count: 12, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80' },
  { name: 'Home Goods', count: 31, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80' },
];

export default function ProductCollection({
  eyebrow = 'Browse',
  title = 'Shop by collection',
  categories = DEFAULT_CATEGORIES,
  onSelect,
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
          <a href="#" className="text-sm font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600">Shop everything →</a>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <a
              key={c.name}
              href="#"
              onClick={(e) => { e.preventDefault(); onSelect?.(c); }}
              className={`group relative block overflow-hidden rounded-3xl ${i === 0 ? 'sm:col-span-2 lg:row-span-2' : ''}`}
            >
              <img src={c.image} alt={c.name} loading="lazy" className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${i === 0 ? 'aspect-[4/3] lg:aspect-auto lg:h-full' : 'aspect-[4/3]'}`} />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                <div>
                  <h3 className="text-xl font-medium">{c.name}</h3>
                  <p className="mt-0.5 text-sm text-white/70">{c.count} products</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-900 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
