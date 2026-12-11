import { useMemo, useState } from 'react';
import { href } from '../lib/router.js';
import {
  CATALOGUES, SECTION_TYPES, COMPONENT_GROUPS, itemsForCatalogue,
} from '../data/catalog.jsx';
import BlockCard from '../components/BlockCard.jsx';

/** Group heading + grid for one catalogue section type/group. */
function Group({ title, target, items }) {
  if (!items.length) return null;
  return (
    <section className="mt-12 first:mt-0">
      <div className="mb-5 flex items-baseline gap-3">
        <h2 className="text-xl font-light tracking-tight">{title}</h2>
        <span className="text-sm text-neutral-500">{items.length} available{target ? ` · ${target} planned in full library` : ''}</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => <BlockCard key={item.id} item={item} />)}
      </div>
    </section>
  );
}

export default function CatalogPage({ catalogueId, route }) {
  const meta = CATALOGUES.find((c) => c.id === catalogueId);
  const [query, setQuery] = useState('');
  const typeFilter = route?.query?.type || '';
  const items = useMemo(() => {
    const all = itemsForCatalogue(catalogueId);
    const q = query.trim().toLowerCase();
    return all.filter((i) =>
      (!typeFilter || i.category === typeFilter) &&
      (!q || `${i.title} ${i.name} ${i.category} ${(i.tags || []).join(' ')} ${i.description}`.toLowerCase().includes(q))
    );
  }, [catalogueId, query, typeFilter]);

  if (!meta) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="text-3xl font-light">Catalogue not found</h1>
        <a href={href('/')} className="mt-4 inline-block underline underline-offset-4">← Back to overview</a>
      </div>
    );
  }

  const filtering = query.trim() || typeFilter;

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16">
      <a href={href('/')} className="text-sm text-neutral-500 transition-opacity hover:opacity-70">← Back</a>
      <div className="mb-8 mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-light tracking-tight">{meta.title}</h1>
          <p className="mt-3 max-w-xl text-neutral-600">{meta.blurb}</p>
          <p className="mt-2 text-sm text-neutral-500">
            {itemsForCatalogue(catalogueId).length} available now · {meta.target} in the full library
          </p>
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter this catalogue…"
          aria-label="Filter catalogue"
          className="w-full rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-neutral-400 sm:w-64"
        />
      </div>

      {typeFilter && (
        <p className="mb-2 text-sm text-neutral-600">
          Showing <strong>{SECTION_TYPES.find((t) => t.id === typeFilter)?.title || typeFilter}</strong> sections.
          <a href={href(`/catalog/${catalogueId}`)} className="ml-3 font-medium text-neutral-900 underline underline-offset-4">Show all</a>
        </p>
      )}

      {items.length === 0 ? (
        <p className="py-16 text-neutral-600">
          Nothing here yet{filtering ? ' for that filter' : ''}. New blocks land weekly — check the roadmap below.
        </p>
      ) : catalogueId === 'sections' && !filtering ? (
        <>
          {SECTION_TYPES.map((t) => (
            <Group key={t.id} title={t.title} target={t.target} items={items.filter((i) => i.category === t.id)} />
          ))}
          {/* sections whose type is not in the taxonomy list */}
          <Group title="More sections" items={items.filter((i) => !SECTION_TYPES.some((t) => t.id === i.category))} />
        </>
      ) : catalogueId === 'components' && !filtering ? (
        <>
          {COMPONENT_GROUPS.map((g) => (
            <Group key={g.id} title={g.title} target={g.target} items={items.filter((i) => i.category === g.id)} />
          ))}
          <Group title="More components" items={items.filter((i) => !COMPONENT_GROUPS.some((g) => g.id === i.category))} />
        </>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => <BlockCard key={item.id} item={item} />)}
        </div>
      )}

      {/* Roadmap */}
      <aside className="mt-20 rounded-3xl border border-neutral-200 bg-white p-8">
        <h2 className="text-lg font-medium tracking-tight">Roadmap</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600">
          {catalogueId === 'sections'
            ? 'Planned against the 156-variant section taxonomy. A chip is filled once at least one block of that type is available.'
            : 'The full library target for this catalogue. Available blocks appear above as they ship.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {(catalogueId === 'sections' ? SECTION_TYPES : catalogueId === 'components' ? COMPONENT_GROUPS : []).map((t) => {
            const have = itemsForCatalogue(catalogueId).filter((i) => i.category === t.id).length;
            return (
              <span
                key={t.id}
                className={`rounded-full border px-3 py-1 text-xs ${have > 0 ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-300 text-neutral-600'}`}
              >
                {t.title} · {have}/{t.target}
              </span>
            );
          })}
          {!['sections', 'components'].includes(catalogueId) && (
            <span className="rounded-full border border-neutral-300 px-3 py-1 text-xs text-neutral-600">
              {meta.target} planned · {itemsForCatalogue(catalogueId).length} available
            </span>
          )}
        </div>
      </aside>
    </section>
  );
}
