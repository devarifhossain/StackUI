// FooterNewsletter — footer topped with a newsletter band, then columns and legal row.
// Copy-paste ready: React only, no dependencies. Wire `onSubscribe` to your list provider.
import { useState } from 'react';

export default function FooterNewsletter({
  brand = 'Stack',
  bandTitle = 'The studio letter',
  bandText = 'One teardown of a great site, every month. Read by 8,000+ designers.',
  placeholder = 'you@company.com',
  onSubscribe,
  columns = [
    { title: 'Studio', links: ['About', 'Work', 'Journal'] },
    { title: 'Services', links: ['Websites', 'E-commerce', 'Motion'] },
    { title: 'Legal', links: ['Privacy', 'Terms', 'Imprint'] },
  ],
  year = new Date().getFullYear(),
  className = '',
  style,
}) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  function subscribe(e) {
    e.preventDefault();
    onSubscribe?.(email);
    setDone(true);
  }

  return (
    <footer className={`border-t border-neutral-200 bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-neutral-200 py-14">
          <div className="min-w-[260px] flex-1">
            <h2 className="text-3xl font-light tracking-tight text-neutral-900">{bandTitle}</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600">{bandText}</p>
          </div>
          {done ? (
            <p className="rounded-full bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-700">✓ Subscribed — see you next month.</p>
          ) : (
            <form onSubmit={subscribe} className="flex w-full max-w-md gap-2">
              <label className="sr-only" htmlFor="footer-newsletter-email">Email address</label>
              <input id="footer-newsletter-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={placeholder} className="min-w-0 flex-1 rounded-full border border-neutral-300 px-5 py-3 text-sm outline-none placeholder:text-neutral-400 focus:border-neutral-900" />
              <button type="submit" className="shrink-0 rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700">Subscribe</button>
            </form>
          )}
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="text-xl font-semibold tracking-tight text-neutral-900">{brand}<span className="text-neutral-400">.</span></p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-600">Websites that feel inevitable. Designed in Dhaka & Berlin, shipped worldwide.</p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (<li key={l}><a href="#" className="text-sm text-neutral-700 transition-colors hover:text-neutral-950">{l}</a></li>))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 py-6 text-xs text-neutral-500">
          <p>© {year} {brand} Studio. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#" className="hover:text-neutral-900">Instagram</a>
            <a href="#" className="hover:text-neutral-900">Dribbble</a>
            <a href="#" className="hover:text-neutral-900">GitHub</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
