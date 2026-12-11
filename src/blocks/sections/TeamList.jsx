// TeamList — editorial people rows: index, avatar, name, role, arrow. Hover inverts the row.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_PEOPLE = [
  { name: 'Arif Hossain', role: 'Founder · Design Engineer', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
  { name: 'Maya Chen', role: 'Design Director', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
  { name: 'Jonas Weber', role: 'Frontend Lead', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
  { name: 'Priya Nair', role: 'Motion Designer', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80' },
  { name: 'Sara Lindqvist', role: 'Brand Director', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
];

export default function TeamList({
  eyebrow = 'The people',
  title = 'You’ll talk to all of us',
  people = DEFAULT_PEOPLE,
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        <ul className="mt-12 border-t border-neutral-200">
          {people.map((p, i) => (
            <li key={p.name}>
              <a href="#" className="group flex items-center gap-5 border-b border-neutral-200 py-5 transition-colors duration-300 hover:bg-neutral-900 hover:text-white sm:gap-8 sm:px-4">
                <span className="w-8 font-mono text-xs text-neutral-400 group-hover:text-neutral-500">0{i + 1}</span>
                <img src={p.image} alt={p.name} loading="lazy" className="h-12 w-12 rounded-full object-cover grayscale transition-all duration-300 group-hover:grayscale-0" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-lg font-medium tracking-tight">{p.name}</span>
                  <span className="block text-sm text-neutral-500 group-hover:text-neutral-400">{p.role}</span>
                </span>
                <span className="hidden text-sm font-medium text-neutral-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white sm:block" aria-hidden="true">Profile →</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-neutral-500">Plus seven more across design, engineering and production — <a href="#contact" className="font-medium text-neutral-900 underline underline-offset-4">join us</a>.</p>
      </div>
    </section>
  );
}
