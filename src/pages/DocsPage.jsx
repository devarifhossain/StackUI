import { href } from '../lib/router.js';
import CodeBlock from '../components/CodeBlock.jsx';
import { ALL_ITEMS } from '../data/catalog.jsx';

const TAILWIND_V4 = `/* CSS-first Tailwind v4 — in your global CSS (e.g. src/index.css) */
@import "tailwindcss";

/* Stack palette tokens — blocks read these variables */
:root {
  --background: #fafafa;
  --foreground: #171717;
  --card: #ffffff;
  --primary: #171717;
  --primary-foreground: #fafafa;
  --muted-foreground: #737373;
  --accent: #2563eb;
  --border: #e5e5e5;
}`;

const ADD_BLOCK = `// src/blocks/buttons/MyButton.jsx — self-contained, React only
export default function MyButton({ children = 'Click me' }) {
  return <button className="rounded-full bg-neutral-900 px-6 py-3
    text-sm font-medium text-white hover:bg-neutral-700">{children}</button>;
}`;

const REGISTRY = `// src/data/catalog.jsx — register it once:
import MyButton from '../blocks/buttons/MyButton.jsx';
import myButtonCode from '../blocks/buttons/MyButton.jsx?raw';

{
  id: 'my-button', name: 'MyButton', title: 'My button',
  kind: 'component', category: 'buttons',
  description: 'What it does, in one sentence.',
  tags: ['button'], deps: ['react'], perf: 'low', mobileOk: true,
  code: myButtonCode, codeFile: 'MyButton.jsx',
  usage: \`
import MyButton from './components/MyButton.jsx';
<MyButton />\`,
  props: [{ name: 'children', type: 'node', def: '"Click me"', desc: 'Label.' }],
  Demo: () => <MyButton />,
}`;

const STRUCTURE = `stack-ui/
├── index.html
├── package.json
└── src/
    ├── main.jsx              # entry
    ├── index.css             # Tailwind v4 + palette tokens (:root)
    ├── App.jsx               # hash router: #/ · #/catalog/:id · #/item/:id · #/docs
    ├── lib/
    │   ├── router.js         # tiny hash router (works on any static host)
    │   └── copy.js           # clipboard + file download helpers
    ├── data/
    │   └── catalog.jsx       # ★ REGISTRY — every block: meta + Demo + ?raw code
    ├── blocks/               # ★ the copy-paste files themselves
    │   ├── buttons/  backgrounds/  navbar/  display/
    │   ├── sections/ reveal/  text/  marquee/  cards/  loaders/
    ├── components/           # docs chrome: CodeBlock (copy UI), cards, layout
    └── pages/                # Home (overview) · Catalog · Item · Docs`;

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-neutral-200 py-12 first:border-t-0">
      <h2 className="font-display text-3xl font-light tracking-tight">{title}</h2>
      <div className="mt-5 max-w-3xl space-y-4 text-[15px] leading-relaxed text-neutral-700">{children}</div>
    </section>
  );
}

export default function DocsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-14">
      <a href={href('/')} className="text-sm text-neutral-500 transition-opacity hover:opacity-70">← Back to overview</a>
      <h1 className="mt-4 font-display text-5xl font-light tracking-tight">Documentation</h1>
      <p className="mt-3 text-sm text-neutral-500">
        <span className="font-medium text-neutral-900">Stack UI</span> — by{' '}
        <a href="https://stackarif.vercel.app/" target="_blank" rel="noreferrer" className="font-medium text-neutral-900 underline-offset-4 hover:underline">Arif Hossain</a>
        {' '}·{' '}
        <a href="https://stackarif.vercel.app/" target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">stackarif.vercel.app</a>
      </p>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-600">
        How this site works, how to use a block in your own React app, and how to add a new
        block to the catalogue. The whole system is one registry file plus one folder of plain components.
      </p>

      <nav className="mt-8 flex flex-wrap gap-2" aria-label="On this page">
        {[['#getting-started', 'Getting started'], ['#using-a-block', 'Using a block'], ['#kits', 'Kits & palettes'], ['#add-a-block', 'Add your own block'], ['#structure', 'Project structure'], ['#roadmap', 'Roadmap']].map(([a, label]) => (
          <a key={a} href={a} className="rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-sm text-neutral-700 transition-colors hover:border-neutral-900">
            {label}
          </a>
        ))}
      </nav>

      <Section id="getting-started" title="Getting started">
        <p>
          There is nothing to install from this site. You copy a <code className="font-mono text-sm">.jsx</code> file,
          paste it into your React project, and import it. The only prerequisite most blocks assume is{' '}
          <strong>React 18+</strong> and — recommended — <strong>Tailwind CSS</strong> for their utility classes.
        </p>
        <p>If your app does not use Tailwind yet, the fastest setup is Tailwind v4 (CSS-first, no config file):</p>
        <CodeBlock
          filename="src/index.css"
          language="css"
          code={TAILWIND_V4}
        />
        <p>
          With that in place, every block on this site works as-is. Prefer your own styles? The classes are plain
          Tailwind — swap them for CSS modules, styled-components, whatever your app already uses. The logic
          (hooks, observers, animations) stays untouched.
        </p>
      </Section>

      <Section id="using-a-block" title="Using a block — the 30-second flow">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Open any block from the <a className="underline underline-offset-4" href={href('/catalog/sections')}>catalogues</a>.</li>
          <li>Check the <strong>Preview</strong> tab — that is the real component, live. Toggle Desktop/Mobile to see it adapt.</li>
          <li>Switch to the <strong>Code</strong> tab → <strong>Copy code</strong> (or Download the <code className="font-mono text-sm">.jsx</code>).</li>
          <li>Save it in your app, e.g. <code className="font-mono text-sm">src/components/HeroSplit.jsx</code>.</li>
          <li>Import it — the <strong>Usage &amp; install</strong> tab shows the exact snippet, and <strong>Props</strong> documents every option.</li>
        </ol>
        <p>
          Why this works so well: the preview and the copied code are <em>the same file</em>. This site imports each
          block twice — once as a component for the live demo, once as raw text (<code className="font-mono text-sm">?raw</code>) for
          the Code tab — so what you see is provably what you copy. No drift, ever.
        </p>
      </Section>

      <Section id="kits" title="Kits & palettes — re-skin everything at once">
        <p>
          Blocks that use colour read CSS variables (<code className="font-mono text-sm">--background</code>,{' '}
          <code className="font-mono text-sm">--foreground</code>, <code className="font-mono text-sm">--primary</code>,{' '}
          <code className="font-mono text-sm">--accent</code>, <code className="font-mono text-sm">--border</code>…).{' '}
          <a className="underline underline-offset-4" href={href('/catalog/kits')}>Kits</a> are ready-made token sets:
          copy one <code className="font-mono text-sm">:root</code> block into your CSS and every block on your page
          changes look instantly — including dark mode, by simply swapping the values.
        </p>
      </Section>

      <Section id="add-a-block" title="Add your own block">
        <p><strong>Step 1</strong> — write a self-contained component file. One file, React only (note any CSS keyframes it needs, right in the file):</p>
        <CodeBlock filename="src/blocks/buttons/MyButton.jsx" code={ADD_BLOCK} />
        <p><strong>Step 2</strong> — register it in <code className="font-mono text-sm">src/data/catalog.jsx</code>:</p>
        <CodeBlock filename="src/data/catalog.jsx (excerpt)" code={REGISTRY} />
        <p>
          That is the entire flow. The block automatically gets a live preview page, a Code tab with copy/download,
          a Usage tab, a props table, search visibility and a card in its catalogue. Demos that need extra chrome
          (replay buttons, sample children) can use a small wrapper component in the registry — the copied code
          stays the pure block file.
        </p>
      </Section>

      <Section id="structure" title="Project structure">
        <CodeBlock filename="tree" language="text" code={STRUCTURE} />
        <p>
          Routing is hash-based (<code className="font-mono text-sm">#/item/magnetic-button</code>) on purpose:
          the built site is fully static files, so it deploys unchanged to Vercel, Netlify, GitHub Pages or any
          static host — no server rewrites needed.
        </p>
        <p>
          Run it locally: <code className="font-mono text-sm">npm install</code> then{' '}
          <code className="font-mono text-sm">npm run dev</code>. Build with <code className="font-mono text-sm">npm run build</code>.
          Currently {ALL_ITEMS.length} blocks are registered and available to copy.
        </p>
      </Section>

      <Section id="roadmap" title="Roadmap — towards 156 sections & 800 library items">
        <p>
          This starter replicates the structure of the Webild MCP catalogue analysed in{' '}
          <code className="font-mono text-sm">WEBILD-ANALYSIS.md</code>: 156 curated section variants, 45 animation
          routes, 16 loaders, 11 backgrounds, 12 buttons, 10 navbars and an 800-item library registry — each entry
          carrying kind, category, roles, tags, deps, perf and verdict metadata.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Phase 1 (this starter):</strong> docs shell, preview/code/copy UX, palette system, first blocks in every catalogue.</li>
          <li><strong>Phase 2:</strong> fill the section taxonomy — hero → features → about → testimonial → footer first — plus the remaining buttons, navbars and loaders.</li>
          <li><strong>Phase 3:</strong> animation depth (pinned/sticky scroll stories, cursor effects), then WebGL scenes behind the <code className="font-mono text-sm">perf</code> metadata discipline.</li>
          <li><strong>Phase 4:</strong> kit builder — per-kit palettes, font presets and section presets, à la Webild’s <code className="font-mono text-sm">kit.json</code>.</li>
        </ul>
        <a href={href('/')} className="inline-block rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700">
          ← Back to the overview
        </a>
      </Section>
    </div>
  );
}
