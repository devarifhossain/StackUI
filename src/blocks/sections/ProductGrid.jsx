// ProductGrid — e-commerce card grid with rating, price and hover add-to-cart.
// Copy-paste ready: React only, no dependencies.
import { useState } from 'react';

const FALLBACK = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80';

export default function ProductGrid({
  eyebrow = 'Shop',
  title = 'New season essentials',
  products = [
    { id: 1, name: 'Merino Crew Sweater', category: 'Knitwear', price: 120, compareAt: 150, rating: 4.9, reviews: 314, tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=900&q=80' },
    { id: 2, name: 'Canvas Tote — Natural', category: 'Bags', price: 68, rating: 4.8, reviews: 502, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80' },
    { id: 3, name: 'Leather Card Wallet', category: 'Accessories', price: 54, compareAt: 72, rating: 4.7, reviews: 188, tag: '-25%', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80' },
    { id: 4, name: 'Everyday Chrono Watch', category: 'Watches', price: 289, rating: 5.0, reviews: 97, tag: 'New', image: FALLBACK },
  ],
  onAdd,
  className = '',
  style,
}) {
  const [added, setAdded] = useState(new Set());

  function add(p) {
    onAdd?.(p);
    setAdded((s) => new Set(s).add(p.id));
    setTimeout(() => setAdded((s) => { const n = new Set(s); n.delete(p.id); return n; }), 1600);
  }

  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
            <h2 className="mt-3 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          </div>
          <a href="#" className="text-sm font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600">View all products →</a>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <article key={p.id} className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative overflow-hidden">
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {p.tag && <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-900 shadow">{p.tag}</span>}
              </div>
              <div className="p-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">{p.category}</p>
                <h3 className="mt-1.5 font-medium text-neutral-900">{p.name}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-neutral-600">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>
                  <strong className="font-medium text-neutral-900">{p.rating.toFixed(1)}</strong> ({p.reviews} reviews)
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-neutral-900">
                    <span className="text-lg font-medium">${p.price}</span>
                    {p.compareAt && <span className="ml-2 text-sm text-neutral-400 line-through">${p.compareAt}</span>}
                  </p>
                  <button type="button" onClick={() => add(p)} className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${added.has(p.id) ? 'bg-emerald-600 text-white' : 'bg-neutral-900 text-white hover:bg-neutral-700'}`}>
                    {added.has(p.id) ? '✓ Added' : 'Add to cart'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
