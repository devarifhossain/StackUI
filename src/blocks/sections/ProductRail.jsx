// ProductRail — horizontally scrolling product rail with snap and arrow controls.
// Copy-paste ready: React only, no dependencies.
import { useRef } from 'react';

const DEFAULT_PRODUCTS = [
  { name: 'Merino Crew', category: 'Knitwear', price: 120, image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=800&q=80' },
  { name: 'Canvas Tote', category: 'Bags', price: 68, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80' },
  { name: 'Chrono Watch', category: 'Watches', price: 289, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' },
  { name: 'Ceramic Vase Set', category: 'Home', price: 84, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80' },
  { name: 'Runner One', category: 'Footwear', price: 145, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80' },
  { name: 'Field Jacket', category: 'Outerwear', price: 210, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80' },
];

export default function ProductRail({
  eyebrow = 'Trending now',
  title = 'Best sellers, sideways',
  products = DEFAULT_PRODUCTS,
  onAdd,
  className = '',
  style,
}) {
  const railRef = useRef(null);
  const scrollBy = (dir) => railRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 pt-20 lg:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
            <h2 className="mt-3 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => scrollBy(-1)} aria-label="Scroll products back" className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-colors hover:border-neutral-900">←</button>
            <button type="button" onClick={() => scrollBy(1)} aria-label="Scroll products forward" className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-colors hover:border-neutral-900">→</button>
          </div>
        </div>
      </div>
      <div
        ref={railRef}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-20 lg:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((p) => (
          <article key={p.name} className="group w-[260px] shrink-0 snap-start overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="overflow-hidden">
              <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex items-end justify-between p-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">{p.category}</p>
                <h3 className="mt-1 font-medium text-neutral-900">{p.name}</h3>
                <p className="mt-1 text-neutral-900">${p.price}</p>
              </div>
              <button type="button" onClick={() => onAdd?.(p)} aria-label={`Add ${p.name} to cart`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-lg text-white transition-all hover:scale-110 hover:bg-neutral-700">+</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
