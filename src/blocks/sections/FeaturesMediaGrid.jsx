// FeaturesMediaGrid — image-led feature cards with overlaid titles and hover zoom.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_FEATURES = [
  { title: 'Brand systems', description: 'Identities that survive contact with real marketing.', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80' },
  { title: 'Marketing sites', description: 'Story-first pages engineered to convert.', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1000&q=80' },
  { title: 'E-commerce', description: 'Checkout flows your CFO and customers both like.', image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1000&q=80' },
  { title: 'Motion & 3D', description: 'Scroll stories with a performance budget attached.', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80' },
];

export default function FeaturesMediaGrid({
  eyebrow = 'Capabilities',
  title = 'Four crafts, one invoice',
  features = DEFAULT_FEATURES,
  className = '',
  style,
}) {
  return (
    <section className={`bg-neutral-950 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">{eyebrow}</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-light tracking-tight text-white lg:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {features.map((f, i) => (
            <a key={f.title} href="#services" className="group relative block overflow-hidden rounded-3xl">
              <img src={f.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="font-mono text-xs text-white/60">0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-light tracking-tight">{f.title}</h3>
                <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-white/70">{f.description}</p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium">Explore craft <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span></p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
