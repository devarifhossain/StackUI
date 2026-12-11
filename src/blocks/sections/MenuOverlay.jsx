// MenuOverlay — full-screen menu demo: trigger button opens a staggered dark overlay menu.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useState } from 'react';

export default function MenuOverlay({
  brand = 'Stack',
  links = [
    { label: 'Home', href: '#', note: 'Start here' },
    { label: 'Work', href: '#work', note: 'Selected projects' },
    { label: 'Studio', href: '#studio', note: 'Who we are' },
    { label: 'Journal', href: '#journal', note: 'Notes & teardowns' },
    { label: 'Contact', href: '#contact', note: 'Start a project' },
  ],
  footerNote = 'hello@stackarif.vercel.app — Dhaka · Berlin',
  className = '',
  style,
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className={`relative overflow-hidden bg-neutral-100 ${className}`} style={style}>
      {/* Trigger bar (normally this is your navbar) */}
      <div className="flex items-center justify-between px-6 py-5">
        <span className="text-lg font-semibold tracking-tight text-neutral-900">{brand}<span className="text-neutral-400">.</span></span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex items-center gap-2.5 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          Menu
          <span className="flex flex-col gap-1" aria-hidden="true">
            <span className="h-px w-4 bg-white" /><span className="h-px w-4 bg-white" />
          </span>
        </button>
      </div>
      <p className="px-6 pb-16 pt-10 text-center text-sm text-neutral-500">Press <strong className="text-neutral-800">Menu</strong> (or Esc to close) — the overlay below is the block.</p>

      {/* Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        className="absolute inset-0 flex flex-col bg-neutral-950 text-white transition-all duration-500"
        style={{
          opacity: open ? 1 : 0,
          visibility: open ? 'visible' : 'hidden',
          clipPath: open ? 'inset(0% 0 0 0)' : 'inset(0 0 100% 0)',
        }}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <span className="text-lg font-semibold tracking-tight">{brand}<span className="text-neutral-500">.</span></span>
          <button type="button" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium transition-colors hover:border-white hover:bg-white/10" autoFocus={open}>
            Close <span aria-hidden="true">✕</span>
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center px-6" aria-label="Overlay menu">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="group flex items-baseline gap-4 border-b border-white/10 py-4 transition-all duration-500"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(18px)',
                transitionDelay: open ? `${120 + i * 70}ms` : '0ms',
              }}
            >
              <span className="font-mono text-xs text-neutral-500">0{i + 1}</span>
              <span className="text-4xl font-light tracking-tight transition-all duration-300 group-hover:translate-x-2 group-hover:text-neutral-300 lg:text-5xl">{l.label}</span>
              <span className="ml-auto hidden text-sm text-neutral-500 sm:block">{l.note}</span>
              <span aria-hidden="true" className="text-neutral-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">→</span>
            </a>
          ))}
        </nav>
        <p className="px-6 pb-7 text-sm text-neutral-500">{footerNote}</p>
      </div>
    </div>
  );
}
