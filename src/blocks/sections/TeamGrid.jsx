// TeamGrid — people cards with photo, name, role and a one-line bio.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_PEOPLE = [
  { name: 'Arif Hossain', role: 'Founder · Design Engineer', bio: 'Ships the motion system and still reviews every pixel.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Maya Chen', role: 'Design Director', bio: 'Previously Arcadia. Owns type, grids and strong opinions about italics.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80' },
  { name: 'Jonas Weber', role: 'Frontend Lead', bio: 'Performance budgets are a religion at exactly 200KB.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Priya Nair', role: 'Motion Designer', bio: 'If it moves on our sites, Priya choreographed it.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80' },
];

export default function TeamGrid({
  eyebrow = 'The team',
  title = 'Twelve people, zero account managers',
  description = 'You talk to the people doing the work. Always.',
  people = DEFAULT_PEOPLE,
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          <p className="max-w-sm leading-relaxed text-neutral-600">{description}</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {people.map((p) => (
            <article key={p.name} className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="overflow-hidden">
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0" />
              </div>
              <div className="p-5">
                <h3 className="font-medium text-neutral-900">{p.name}</h3>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-neutral-500">{p.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{p.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
