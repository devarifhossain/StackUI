// TestimonialGrid — masonry-style three-column quote wall with a highlighted card.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_QUOTES = [
  { quote: 'Our bounce rate fell off a cliff — in the good way. People finally stay to read.', name: 'Maya Chen', role: 'Northwind', initials: 'MC', featured: true },
  { quote: 'Live previews every Friday. No PowerPoint theatre.', name: 'Jonas Weber', role: 'Studio Weber', initials: 'JW' },
  { quote: 'The site pays for itself every month in saved ad spend.', name: 'Priya Nair', role: 'Helios', initials: 'PN' },
  { quote: 'They argued with our brief — politely, and correctly twice.', name: 'Tomás Rivera', role: 'Arcadia', initials: 'TR' },
  { quote: 'First agency that writes docs our team actually reads.', name: 'Sara Lindqvist', role: 'Kite', initials: 'SL' },
  { quote: 'Launched on a Tuesday. Bookings by Friday. Enough said.', name: 'David Okafor', role: 'Mono', initials: 'DO', featured: true },
];

export default function TestimonialGrid({
  eyebrow = 'Wall of love',
  title = 'Short, specific, unscripted',
  quotes = DEFAULT_QUOTES,
  className = '',
  style,
}) {
  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {quotes.map((q) => (
            <figure
              key={q.name}
              className={`break-inside-avoid rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-1 ${
                q.featured ? 'border-neutral-900 bg-neutral-900 text-white shadow-xl' : 'border-neutral-200 bg-white'
              }`}
            >
              <div className={`flex gap-0.5 ${q.featured ? 'text-amber-400' : 'text-amber-500'}`} aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (<svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>))}
              </div>
              <blockquote className={`mt-4 leading-relaxed ${q.featured ? 'text-lg font-light text-white' : 'text-[15px] text-neutral-700'}`}>“{q.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold ${q.featured ? 'bg-white text-neutral-900' : 'bg-neutral-900 text-white'}`}>{q.initials}</span>
                <span>
                  <span className={`block text-sm font-medium ${q.featured ? 'text-white' : 'text-neutral-900'}`}>{q.name}</span>
                  <span className={`block text-xs ${q.featured ? 'text-neutral-400' : 'text-neutral-500'}`}>{q.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
