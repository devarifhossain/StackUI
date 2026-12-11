// FooterBrand — dark footer with link columns and a giant outlined wordmark.
// Copy-paste ready: React only, no dependencies.
export default function FooterBrand({
  brand = 'Stack',
  tagline = 'Websites that feel inevitable — designed in Dhaka & Berlin.',
  columns = [
    { title: 'Studio', links: ['About', 'Work', 'Journal', 'Careers'] },
    { title: 'Services', links: ['Websites', 'E-commerce', 'Motion', 'Brand'] },
    { title: 'Connect', links: ['Instagram', 'Dribbble', 'GitHub', 'LinkedIn'] },
  ],
  email = 'hello@stackarif.vercel.app',
  year = new Date().getFullYear(),
  className = '',
  style,
}) {
  return (
    <footer className={`bg-neutral-950 text-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 pt-16">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div>
            <p className="text-xl font-semibold tracking-tight">{brand}<span className="text-neutral-500">.</span></p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-400">{tagline}</p>
            <a href={`mailto:${email}`} className="mt-5 inline-block rounded-full border border-white/25 px-5 py-2 text-sm font-medium transition-colors hover:border-white hover:bg-white/10">{email}</a>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}><a href="#" className="text-sm text-neutral-300 transition-colors hover:text-white">{l}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p
          aria-hidden="true"
          className="select-none text-center font-light leading-[0.85] tracking-tight text-transparent"
          style={{ fontSize: 'clamp(5rem, 17vw, 15rem)', WebkitTextStroke: '1px rgba(255,255,255,0.35)' }}
        >
          {brand}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-neutral-500">
          <p>© {year} {brand} Studio. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#" className="transition-colors hover:text-white">Privacy</a>
            <a href="#" className="transition-colors hover:text-white">Terms</a>
            <a href="#" className="transition-colors hover:text-white">Back to top ↑</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
