import { useMemo, useState } from 'react';
import { href } from '../lib/router.js';
import { ALL_ITEMS, CATALOGUES, SECTION_TYPES, itemsForCatalogue } from '../data/catalog.jsx';
import BlockCard from '../components/BlockCard.jsx';

function matches(item, q) {
  if (!q) return true;
  const hay = `${item.title} ${item.name} ${item.category} ${item.kind} ${(item.tags || []).join(' ')} ${item.description}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
}

export default function Home({ route }) {
  const q = route?.query?.q || '';
  const [filter, setFilter] = useState(q);
  const effectiveQ = q || filter;
  const results = useMemo(() => ALL_ITEMS.filter((i) => matches(i, effectiveQ)), [effectiveQ]);
  const searching = effectiveQ.trim().length > 0;

  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      {/* ── Overview hero ─────────────────────────────────────────── */}
      <section className="py-16 lg:py-20">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">
          Documentation · Catalogue · Copy-paste library
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-light leading-[1.05] tracking-tight lg:text-6xl">
          React blocks you can{' '}
          <em className="font-serif italic text-neutral-500">copy, paste</em>{' '}
          and ship today.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600">
          Every section, component, animation and loader on this site runs live on this page —
          and the code behind the preview is exactly what you copy into your own app.
          No installs, no lock-in: one self-contained <code className="font-mono text-base">.jsx</code> file per block.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={href('/catalog/sections')} className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700">
            Browse sections
          </a>
          <a href={href('/docs')} className="rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900">
            How copy-paste works
          </a>
        </div>
        <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-neutral-200 pt-8">
          <div>
            <dd className="text-3xl font-light">{ALL_ITEMS.length}</dd>
            <dt className="mt-1 text-xs uppercase tracking-widest text-neutral-500">Blocks available now</dt>
          </div>
          <div>
            <dd className="text-3xl font-light">156</dd>
            <dt className="mt-1 text-xs uppercase tracking-widest text-neutral-500">Section variants planned</dt>
          </div>
          <div>
            <dd className="text-3xl font-light">800</dd>
            <dt className="mt-1 text-xs uppercase tracking-widest text-neutral-500">Library items target</dt>
          </div>
          <div>
            <dd className="text-3xl font-light">React only</dd>
            <dt className="mt-1 text-xs uppercase tracking-widest text-neutral-500">Zero extra dependencies</dt>
          </div>
        </dl>
      </section>

      {/* ── Catalogue cards (Webild-style index) ──────────────────── */}
      <section aria-label="Catalogues" className="pb-4">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-light tracking-tight">Catalogues</h2>
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter blocks by name, tag, category…"
            aria-label="Filter blocks"
            className="w-full rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-neutral-400 sm:w-80"
          />
        </div>

        {searching ? (
          <div>
            <p className="mb-6 text-sm text-neutral-500">
              {results.length} result{results.length === 1 ? '' : 's'} for “{effectiveQ}”
              <button type="button" onClick={() => { setFilter(''); window.location.hash = '/'; }} className="ml-3 font-medium text-neutral-900 underline underline-offset-4">
                Clear
              </button>
            </p>
            <div className="grid gap-4 pb-16 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((item) => <BlockCard key={item.id} item={item} />)}
            </div>
            {results.length === 0 && (
              <p className="pb-16 text-neutral-600">No blocks match yet — try “button”, “marquee” or “pricing”.</p>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {CATALOGUES.map((c) => (
                <a key={c.id} href={href(c.href)} className="group">
                  <div className="card relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg p-6 text-center transition-opacity hover:opacity-80">
                    <h3 className="text-xl font-normal">{c.title}</h3>
                    <span className="text-sm text-neutral-500">
                      {itemsForCatalogue(c.id).length} available · {c.target} planned
                    </span>
                  </div>
                </a>
              ))}
              <a href={href('/docs')} className="group">
                <div className="card relative flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg bg-neutral-900 p-6 text-center text-white transition-opacity hover:opacity-85" style={{ background: '#171717' }}>
                  <h3 className="text-xl font-normal">Getting started</h3>
                  <span className="text-sm text-neutral-400">Install → copy a block → import it</span>
                </div>
              </a>
            </div>

            {/* ── All available blocks ─────────────────────────────── */}
            <h2 className="mb-6 mt-16 text-2xl font-light tracking-tight">All available blocks</h2>
            <div className="grid gap-4 pb-16 sm:grid-cols-2 lg:grid-cols-3">
              {ALL_ITEMS.map((item) => <BlockCard key={item.id} item={item} />)}
            </div>

            {/* ── Roadmap: section taxonomy ────────────────────────── */}
            <section className="border-t border-neutral-200 py-14">
              <h2 className="text-2xl font-light tracking-tight">Roadmap — section taxonomy</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
                The full catalogue is planned against the 156-variant section taxonomy
                (hero 37, features 33, about 18…). Blocks land in <code className="font-mono">src/blocks/</code> and
                appear here automatically — see the Docs page to add your own.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {SECTION_TYPES.map((t) => {
                  const have = ALL_ITEMS.filter((i) => i.kind === 'section' && i.category === t.id).length;
                  return (
                    <a
                      key={t.id}
                      href={href(`/catalog/sections?type=${t.id}`)}
                      className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                        have > 0
                          ? 'border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-700'
                          : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900'
                      }`}
                    >
                      {t.title} <span className="opacity-60">{have}/{t.target}</span>
                    </a>
                  );
                })}
              </div>
            </section>

            {/* ── How it works ─────────────────────────────────────── */}
            <section className="border-t border-neutral-200 py-14">
              <h2 className="text-2xl font-light tracking-tight">How copy-paste works</h2>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {[
                  ['1', 'Preview it live', 'Every block on this site is the real component, rendered. What you see is literally what you copy.'],
                  ['2', 'Show code → Copy', 'Open a block, switch to the Code tab and press Copy code (or Download .jsx). One self-contained file.'],
                  ['3', 'Paste & import', 'Drop the file in your React app and import it like any component. Restyle with Tailwind or CSS variables.'],
                ].map(([n, title, body]) => (
                  <div key={n} className="rounded-3xl border border-neutral-200 bg-white p-7">
                    <p className="text-sm font-medium uppercase tracking-[0.25em] text-neutral-400">Step {n}</p>
                    <h3 className="mt-4 text-xl font-medium tracking-tight">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{body}</p>
                  </div>
                ))}
              </div>
              <a href={href('/docs')} className="mt-8 inline-block rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700">
                Read the docs →
              </a>
            </section>
          </>
        )}
      </section>
    </div>
  );
}
