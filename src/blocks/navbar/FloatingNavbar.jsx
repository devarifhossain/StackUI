// FloatingNavbar — pill navbar that appears after scrolling a little.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useState } from 'react';

export default function FloatingNavbar({
  brand = 'Stack',
  links = [
    { label: 'Work', href: '#work' },
    { label: 'Studio', href: '#studio' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  cta = { label: 'Start a project', href: '#contact' },
  className = '',
  style,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-4 z-50 mx-auto w-[min(680px,calc(100%-2rem))] ${className}`}
      style={style}
    >
      <nav
        className="flex items-center justify-between gap-4 rounded-full border border-neutral-200 bg-white/80 py-2 pl-5 pr-2 shadow-sm backdrop-blur-xl transition-all duration-500"
        style={{
          opacity: scrolled ? 1 : 0.92,
          transform: scrolled ? 'translateY(0)' : 'translateY(4px)',
        }}
      >
        <a href="#" className="text-base font-semibold tracking-tight text-neutral-900">
          {brand}
          <span className="text-neutral-400">.</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-neutral-600 transition-colors hover:text-neutral-900">
              {l.label}
            </a>
          ))}
        </div>
        <a
          href={cta.href}
          className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          {cta.label}
        </a>
      </nav>
    </header>
  );
}
