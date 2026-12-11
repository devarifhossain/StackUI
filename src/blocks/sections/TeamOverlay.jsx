// TeamOverlay — full-bleed portrait cards with name/role overlaid at the base.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_PEOPLE = [
  { name: 'Sara Lindqvist', role: 'Brand Director', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80' },
  { name: 'David Okafor', role: 'Partner', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80' },
  { name: 'Tomás Rivera', role: '3D & Motion', image: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=900&q=80' },
  { name: 'Lena Hoffmann', role: 'Producer', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80' },
];

export default function TeamOverlay({
  eyebrow = 'People',
  title = 'Faces behind the work',
  people = DEFAULT_PEOPLE,
  className = '',
  style,
}) {
  return (
    <section className={`bg-neutral-950 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-light tracking-tight text-white lg:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {people.map((p) => (
            <article key={p.name} className="group relative overflow-hidden rounded-3xl">
              <img src={p.image} alt={p.name} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-lg font-medium">{p.name}</h3>
                <p className="text-xs uppercase tracking-[0.18em] text-white/70">{p.role}</p>
                <span className="mt-3 block h-px w-8 bg-white/50 transition-all duration-500 group-hover:w-full" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
