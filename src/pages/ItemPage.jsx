import { useState } from 'react';
import { href } from '../lib/router.js';
import { copyText, downloadText } from '../lib/copy.js';
import { getItem, relatedTo, CATALOGUES } from '../data/catalog.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import BlockCard, { Badges } from '../components/BlockCard.jsx';

const TABS = [
  { id: 'preview', label: 'Preview' },
  { id: 'code', label: 'Code' },
  { id: 'usage', label: 'Usage & install' },
  { id: 'props', label: 'Props' },
];

export default function ItemPage({ id }) {
  const item = getItem(id);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState('preview');
  const [device, setDevice] = useState('desktop');

  if (!item) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="text-3xl font-light">Block not found</h1>
        <p className="mt-3 text-neutral-600">“{id}” is not in the catalogue.</p>
        <a href={href('/')} className="mt-4 inline-block underline underline-offset-4">← Back to overview</a>
      </div>
    );
  }

  const catalogue =
    item.kind === 'section' ? 'sections'
    : item.kind === 'component' ? 'components'
    : item.kind === 'effect' ? 'animation'
    : item.kind === 'loader' ? 'loaders'
    : 'kits';
  const catMeta = CATALOGUES.find((c) => c.id === catalogue);
  const Demo = item.Demo;
  const extraDeps = (item.deps || []).filter((d) => d !== 'react');
  const related = relatedTo(item);

  async function onCopyMain() {
    await copyText(item.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <article className="mx-auto w-full max-w-6xl px-6 py-14">
      <a href={href(`/catalog/${catalogue}`)} className="text-sm text-neutral-500 transition-opacity hover:opacity-70">
        ← {catMeta?.title || 'Catalogue'}
      </a>

      {/* Header */}
      <div className="mt-4 flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-2xl">
          <Badges item={item} />
          <h1 className="mt-4 font-display text-4xl font-light tracking-tight lg:text-5xl">{item.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-neutral-600">{item.description}</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-500">
            <span>File: <code className="font-mono text-neutral-800">{item.codeFile}</code></span>
            <span>Deps: <code className="font-mono text-neutral-800">{(item.deps || []).join(', ') || 'none'}</code></span>
            <span>{item.mobileOk ? 'Mobile OK' : 'Desktop-first'}</span>
          </p>
          {item.notes && (
            <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">
              ⚠ {item.notes}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={onCopyMain}
            className={`rounded-full px-6 py-3 text-sm font-medium text-white transition-colors ${
              copied ? 'bg-emerald-600' : 'bg-neutral-900 hover:bg-neutral-700'
            }`}
          >
            {copied ? '✓ Code copied!' : '⧉ Copy code'}
          </button>
          <button
            type="button"
            onClick={() => downloadText(item.codeFile, item.code)}
            className="rounded-full border border-neutral-300 bg-white px-6 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
          >
            ↓ Download {item.codeFile}
          </button>
        </div>
      </div>

      {/* Tabs — Preview / Code / Usage / Props */}
      <div className="mt-10 flex flex-wrap items-center gap-2" role="tablist" aria-label="Block views">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              tab === t.id ? 'bg-neutral-900 text-white' : 'border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900'
            }`}
          >
            {t.id === 'code' && '⧉ '}
            {t.label}
          </button>
        ))}
        {tab === 'preview' && Demo && (
          <span className="ml-auto flex items-center gap-1 rounded-full border border-neutral-300 bg-white p-1 text-xs">
            {['desktop', 'mobile'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDevice(d)}
                className={`rounded-full px-3 py-1 font-medium capitalize transition-colors ${
                  device === d ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {d === 'desktop' ? 'Desktop' : 'Mobile'}
              </button>
            ))}
          </span>
        )}
      </div>

      <div className="mt-5">
        {tab === 'preview' && Demo && (
          <div className="preview-stage overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-all">
            <div
              className="mx-auto transition-[max-width] duration-500"
              style={{ maxWidth: device === 'mobile' ? 390 : '100%' }}
            >
              <Demo />
            </div>
          </div>
        )}

        {tab === 'code' && (
          <CodeBlock code={item.code} filename={item.codeFile} language={item.kind === 'kit' ? 'css' : 'jsx'} />
        )}

        {tab === 'usage' && (
          <div className="space-y-8">
            <ol className="space-y-3 text-[15px] leading-relaxed text-neutral-700">
              <li><strong className="text-neutral-900">1. Copy the file.</strong> Use the Code tab above (or Download) and save it as{' '}
                <code className="font-mono text-sm">{item.codeFile}</code> in your project — e.g. <code className="font-mono text-sm">src/components/{item.codeFile}</code>.
              </li>
              <li><strong className="text-neutral-900">2. Install dependencies.</strong>{' '}
                {extraDeps.length
                  ? <>Run <code className="font-mono text-sm">npm i {extraDeps.join(' ')}</code>.</>
                  : <>None beyond React itself — this block is copy-paste and go.</>}
              </li>
              <li><strong className="text-neutral-900">3. Tailwind CSS (recommended).</strong> Most blocks use Tailwind utility classes. If your app has none yet, add Tailwind v4 — see the <a className="underline underline-offset-4" href={href('/docs')}>Docs → Getting started</a>.</li>
              <li><strong className="text-neutral-900">4. Import and go.</strong></li>
            </ol>
            <CodeBlock code={item.usage} filename={`Usage — ${item.name}`} language="jsx" maxHeight={420} />
          </div>
        )}

        {tab === 'props' && (
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
                  <th className="px-5 py-3 font-medium">Prop</th>
                  <th className="px-5 py-3 font-medium">Type</th>
                  <th className="px-5 py-3 font-medium">Default</th>
                  <th className="px-5 py-3 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {(item.props || []).map((p) => (
                  <tr key={p.name} className="border-b border-neutral-100 last:border-0">
                    <td className="px-5 py-3.5 font-mono text-[13px] font-medium text-neutral-900">{p.name}</td>
                    <td className="px-5 py-3.5 font-mono text-[13px] text-neutral-600">{p.type}</td>
                    <td className="px-5 py-3.5 font-mono text-[13px] text-neutral-600">{p.def}</td>
                    <td className="px-5 py-3.5 leading-relaxed text-neutral-600">{p.desc}</td>
                  </tr>
                ))}
                {!item.props?.length && (
                  <tr><td colSpan={4} className="px-5 py-6 text-neutral-600">No documented props — edit the file freely, it’s yours now.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-2xl font-light tracking-tight">Related blocks</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <BlockCard key={r.id} item={r} />)}
          </div>
        </section>
      )}
    </article>
  );
}
