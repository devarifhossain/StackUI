// SiteFooter — giant wordmark footer with link columns and a local-time clock.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useState } from 'react';

export default function SiteFooter({
  brand = 'Stack',
  tagline = 'Design studio for the web.',
  columns = [
    { title: 'Studio', links: ['About', 'Work', 'Journal', 'Careers'] },
    { title: 'Services', links: ['Websites', 'E-commerce', 'Motion', 'Brand'] },
    { title: 'Socials', links: ['Instagram', 'Dribbble', 'GitHub', 'LinkedIn'] },
  ],
  email = 'hello@stackarif.vercel.app',
  year = new Date().getFullYear(),
  className = '',
  style,
}) {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <footer className={`border-t border-neutral-200 bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="text-lg font-semibold tracking-tight text-neutral-900">
              {brand}<span className="text-neutral-400">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-600">{tagline}</p>
            <a href={`mailto:${email}`} className="mt-5 inline-block text-sm font-medium text-neutral-900 underline-offset-4 hover:underline">
              {email}
            </a>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-neutral-700 transition-colors hover:text-neutral-950">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p
          aria-hidden="true"
          className="mt-16 select-none text-center font-light leading-none tracking-tight text-neutral-900"
          style={{ fontSize: 'clamp(4rem, 14vw, 12rem)' }}
        >
          {brand}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500">
          <p>© {year} {brand} Studio. All rights reserved.</p>
          <p className="tabular-nums">Local time — {time}</p>
          <p className="flex gap-5">
            <a href="#" className="hover:text-neutral-900">Privacy</a>
            <a href="#" className="hover:text-neutral-900">Terms</a>
            <a href="#" className="hover:text-neutral-900">Back to top ↑</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
