import { useState } from 'react';
import { href } from '../lib/router.js';
import { ALL_ITEMS } from '../data/catalog.jsx';

const NAV = [
  { label: 'Sections', path: '/catalog/sections' },
  { label: 'Components', path: '/catalog/components' },
  { label: 'Animation', path: '/catalog/animation' },
  { label: 'Loaders', path: '/catalog/loaders' },
  { label: 'Kits', path: '/catalog/kits' },
  { label: 'Docs', path: '/docs' },
];

export default function Layout({ children, route }) {
  const [query, setQuery] = useState('');
  const here = route?.path || '/';

  function submitSearch(e) {
    e.preventDefault();
    window.location.hash = `/?q=${encodeURIComponent(query.trim())}`;
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-6">
          <a href={href('/')} className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-sm font-semibold text-white">S</span>
            <span className="font-display text-[15px] font-medium tracking-tight">
              Stack UI <span className="text-neutral-400">Docs</span>
            </span>
          </a>

          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Catalogues">
            {NAV.map((n) => (
              <a
                key={n.path}
                href={href(n.path)}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors hover:bg-neutral-100 hover:text-neutral-900 ${
                  here === n.path || here.startsWith(n.path) ? 'text-neutral-950 font-medium' : 'text-neutral-600'
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <form onSubmit={submitSearch} className="ml-auto hidden sm:block" role="search">
            <label className="sr-only" htmlFor="site-search">Search blocks</label>
            <input
              id="site-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${ALL_ITEMS.length} blocks…`}
              className="w-48 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm outline-none transition-all placeholder:text-neutral-400 focus:w-64 focus:border-neutral-400"
            />
          </form>
          <a
            href={href('/docs')}
            className="ml-auto rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700 sm:ml-0"
          >
            Get started
          </a>
        </div>
      </header>
      <nav className="flex gap-1 overflow-x-auto border-b border-neutral-200/70 bg-white/80 px-4 py-2 backdrop-blur-xl lg:hidden" aria-label="Catalogues mobile">
        {NAV.map((n) => (
          <a
            key={n.path}
            href={href(n.path)}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors hover:bg-neutral-100 ${
              here === n.path || here.startsWith(n.path) ? 'font-medium text-neutral-950' : 'text-neutral-600'
            }`}
          >
            {n.label}
          </a>
        ))}
      </nav>

      <main>{children}</main>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-sm text-neutral-500">
          <p>
            <span className="font-medium text-neutral-900">Stack UI</span> — copy-paste React blocks by{' '}
            <a href="https://stackarif.vercel.app/" target="_blank" rel="noreferrer" className="font-medium text-neutral-900 underline-offset-4 hover:underline">
              Arif Hossain
            </a>
            . MIT-friendly starter code.
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            {NAV.slice(0, 5).map((n) => (
              <a key={n.path} href={href(n.path)} className="transition-colors hover:text-neutral-900">{n.label}</a>
            ))}
          </p>
        </div>
      </footer>
    </div>
  );
}
