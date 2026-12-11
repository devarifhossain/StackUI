// SocialProofBar — avatar stack + stars + logo row in one trust strip.
// Copy-paste ready: React only, no dependencies.
export default function SocialProofBar({
  avatars = ['MC', 'JW', 'PN', 'TR', 'SL', 'DO'],
  rating = '4.9',
  reviews = '2,400+',
  text = 'teams ship their marketing sites with Stack UI',
  logos = ['Northwind', 'Arcadia', 'Helios', 'Kite', 'Mono', 'Vertex'],
  className = '',
  style,
}) {
  return (
    <section className={`border-y border-neutral-200 bg-white ${className}`} style={style}>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-10 lg:flex-row lg:justify-between">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
          <span className="flex -space-x-2.5">
            {avatars.map((a) => (
              <span key={a} className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-neutral-900 text-[11px] font-semibold text-white shadow-sm">{a}</span>
            ))}
          </span>
          <div>
            <p className="flex items-center justify-center gap-1 text-amber-500 sm:justify-start" aria-label={`Rated ${rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (<svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>))}
              <strong className="ml-1.5 text-sm font-medium text-neutral-900">{rating}</strong>
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              <strong className="font-medium text-neutral-900">{reviews}</strong> {text}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-3" aria-label="Trusted by">
          {logos.map((l) => (
            <span key={l} className="text-sm font-semibold uppercase tracking-widest text-neutral-400 transition-colors hover:text-neutral-700">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
