// FaqTwoColumn — two-column accordion grid under a centred heading. Self-contained.
// Copy-paste ready: React only, no dependencies.
import { useRef, useState } from 'react';

function Item({ title, children, open, onToggle }) {
  const bodyRef = useRef(null);
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white transition-colors hover:border-neutral-400">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-[15px] font-medium text-neutral-900">
        {title}
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 transition-transform duration-300" style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }} aria-hidden="true">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg>
        </span>
      </button>
      <div ref={bodyRef} className="overflow-hidden transition-[height] duration-500 ease-out" style={{ height: open ? bodyRef.current?.scrollHeight : 0 }}>
        <p className="px-5 pb-5 text-sm leading-relaxed text-neutral-600">{children}</p>
      </div>
    </div>
  );
}

export default function FaqTwoColumn({
  eyebrow = 'FAQ',
  title = 'Still curious?',
  items = [
    { title: 'How much does a site cost?', content: 'Most marketing sites land between $5k–$15k fixed. You get a fixed quote before kickoff — no hourly meters running in the background.' },
    { title: 'Can you match our brand?', content: 'Yes. We either extend your existing identity or build a token system (colours, type, spacing) your team keeps forever.' },
    { title: 'Who writes the copy?', content: 'We draft it with you in two workshops, then polish in-engine. You approve every word on the live preview.' },
    { title: 'Do you do SEO?', content: 'Technical SEO is baked in: semantic markup, meta system, sitemap and speed budgets. Strategy partnerships available on retainer.' },
    { title: 'What if we need pages later?', content: 'Sections are modular — adding a page is composing blocks, not archaeology. Handover docs cover every pattern we ship.' },
    { title: 'Do you offer support?', content: '30 days of fixes included. After that, care plans from $99/mo cover hosting, updates and a guaranteed response time.' },
  ],
  className = '',
  style,
}) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        </div>
        <div className="mt-12 grid items-start gap-4 lg:grid-cols-2">
          {items.map((item, i) => (
            <Item key={item.title} title={item.title} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}>
              {item.content}
            </Item>
          ))}
        </div>
      </div>
    </section>
  );
}
