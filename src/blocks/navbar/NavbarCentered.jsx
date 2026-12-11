// NavbarCentered — logo in the middle, links split left/right, hairline base.
// Copy-paste ready: React only, no dependencies.
export default function NavbarCentered({
  brand = 'Stack',
  leftLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Studio', href: '#studio' },
  ],
  rightLinks = [
    { label: 'Journal', href: '#journal' },
    { label: 'Contact', href: '#contact' },
  ],
  className = '',
  style,
}) {
  const linkCls = 'text-sm text-neutral-600 transition-colors hover:text-neutral-950';
  return (
    <header className={`sticky top-0 z-50 border-b border-neutral-200/80 bg-white/85 backdrop-blur-xl ${className}`} style={style}>
      <nav className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-6 py-4" aria-label="Main">
        <div className="hidden items-center gap-7 sm:flex">
          {leftLinks.map((l) => (<a key={l.label} href={l.href} className={linkCls}>{l.label}</a>))}
        </div>
        <a href="#" className="justify-self-center text-xl font-semibold tracking-tight text-neutral-900">
          {brand}<span className="text-neutral-400">.</span>
        </a>
        <div className="hidden items-center justify-end gap-7 sm:flex">
          {rightLinks.map((l) => (<a key={l.label} href={l.href} className={linkCls}>{l.label}</a>))}
        </div>
        <div className="flex justify-end gap-2 sm:hidden">
          {[...leftLinks, ...rightLinks].slice(0, 2).map((l) => (<a key={l.label} href={l.href} className={linkCls}>{l.label}</a>))}
        </div>
      </nav>
    </header>
  );
}
