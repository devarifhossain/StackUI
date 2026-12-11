// NavbarDropdown — top bar with hover dropdown panels (mouse + keyboard focus friendly).
// Copy-paste ready: React only, no dependencies.
import { useState } from 'react';

export default function NavbarDropdown({
  brand = 'Stack',
  menus = [
    { label: 'Work', links: [{ label: 'Selected projects', href: '#work' }, { label: 'Case studies', href: '#work' }, { label: 'Awards', href: '#work' }] },
    { label: 'Services', links: [{ label: 'Websites', href: '#services' }, { label: 'E-commerce', href: '#services' }, { label: 'Motion & 3D', href: '#services' }] },
    { label: 'Studio', links: [{ label: 'About', href: '#studio' }, { label: 'Journal', href: '#journal' }, { label: 'Careers', href: '#studio' }] },
  ],
  cta = { label: 'Start a project', href: '#contact' },
  className = '',
  style,
}) {
  const [open, setOpen] = useState(null);

  return (
    <header className={`sticky top-0 z-50 border-b border-neutral-200/80 bg-white/85 backdrop-blur-xl ${className}`} style={style} onMouseLeave={() => setOpen(null)}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4" aria-label="Main">
        <a href="#" className="text-lg font-semibold tracking-tight text-neutral-900">{brand}<span className="text-neutral-400">.</span></a>
        <div className="hidden items-center gap-1 md:flex">
          {menus.map((m) => (
            <div key={m.label} className="relative" onMouseEnter={() => setOpen(m.label)} onFocus={() => setOpen(m.label)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null); }}>
              <button type="button" aria-haspopup="true" aria-expanded={open === m.label} className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-colors hover:bg-neutral-100 ${open === m.label ? 'bg-neutral-100 text-neutral-950' : 'text-neutral-700'}`}>
                {m.label}
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300" style={{ transform: open === m.label ? 'rotate(180deg)' : 'rotate(0deg)' }} aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <div
                className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-2 transition-all duration-300"
                style={{ opacity: open === m.label ? 1 : 0, transform: `translate(-50%, ${open === m.label ? '0px' : '8px'})`, visibility: open === m.label ? 'visible' : 'hidden' }}
              >
                <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">
                  {m.links.map((l) => (
                    <a key={l.label} href={l.href} onClick={() => setOpen(null)} className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm text-neutral-700 transition-colors hover:bg-neutral-900 hover:text-white">
                      {l.label}
                      <span aria-hidden="true" className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <a href={cta.href} className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700">{cta.label}</a>
      </nav>
    </header>
  );
}
