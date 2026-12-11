// ProductShowcase — featured product with selectable colour variants and quantity.
// Copy-paste ready: React only, no dependencies.
import { useState } from 'react';

export default function ProductShowcase({
  eyebrow = 'Featured',
  name = 'Everyday Chrono Watch',
  description = 'A 40mm brushed-steel case, Japanese automatic movement and a strap that ages better than you will. Water resistant to 100m.',
  price = 289,
  compareAt = 340,
  rating = 5.0,
  reviews = 97,
  variants = [
    { label: 'Tan leather', swatch: '#b07d4f', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80' },
    { label: 'Black leather', swatch: '#262626', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1400&q=80' },
    { label: 'Steel bracelet', swatch: '#d4d4d8', image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1400&q=80' },
  ],
  perks = ['Free worldwide shipping', '2-year warranty', '30-day returns'],
  onAdd,
  className = '',
  style,
}) {
  const [variant, setVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const active = variants[variant];

  function add() {
    onAdd?.({ name, variant: active.label, qty, price });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div className="overflow-hidden rounded-[2rem] bg-white">
          <img key={active.label} src={active.image} alt={`${name} — ${active.label}`} className="aspect-[4/3] w-full object-cover" style={{ animation: 'fadeInOpacity .5s ease both' }} />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-3 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{name}</h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-neutral-600">
            <span className="flex text-amber-500" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => (<svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>))}</span>
            <strong className="font-medium text-neutral-900">{rating.toFixed(1)}</strong> · {reviews} reviews
          </p>
          <p className="mt-5 max-w-md leading-relaxed text-neutral-600">{description}</p>

          <p className="mt-7 text-sm font-medium text-neutral-900">
            Strap — <span className="font-normal text-neutral-600">{active.label}</span>
          </p>
          <div className="mt-3 flex gap-2.5">
            {variants.map((v, i) => (
              <button key={v.label} type="button" onClick={() => setVariant(i)} aria-label={v.label} aria-pressed={i === variant} className="h-10 w-10 rounded-full border-2 transition-transform hover:scale-110" style={{ background: v.swatch, borderColor: i === variant ? '#171717' : 'transparent', boxShadow: '0 0 0 2px #fff inset' }} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <p className="text-3xl font-light text-neutral-900">
              ${price}
              {compareAt && <span className="ml-3 text-lg text-neutral-400 line-through">${compareAt}</span>}
            </p>
            <div className="flex items-center rounded-full border border-neutral-300 bg-white">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 text-lg text-neutral-700 hover:text-neutral-950" aria-label="Decrease quantity">−</button>
              <span className="w-6 text-center text-sm font-medium tabular-nums">{qty}</span>
              <button type="button" onClick={() => setQty(Math.min(9, qty + 1))} className="px-4 py-2 text-lg text-neutral-700 hover:text-neutral-950" aria-label="Increase quantity">+</button>
            </div>
          </div>

          <button type="button" onClick={add} className={`mt-6 w-full rounded-full py-3.5 text-sm font-medium text-white transition-colors sm:w-auto sm:px-10 ${added ? 'bg-emerald-600' : 'bg-neutral-900 hover:bg-neutral-700'}`}>
            {added ? `✓ Added ${qty} to cart` : `Add to cart — $${price * qty}`}
          </button>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-neutral-600">
            {perks.map((p) => (<li key={p} className="flex items-center gap-1.5"><span className="text-emerald-600" aria-hidden="true">✓</span>{p}</li>))}
          </ul>
        </div>
      </div>
      <style>{`@keyframes fadeInOpacity { from { opacity: 0; } to { opacity: 1; } }`}</style>
    </section>
  );
}
