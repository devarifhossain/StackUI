// FaqSplit — sticky intro left, accordion right. Self-contained (accordion included).
// Copy-paste ready: React only, no dependencies.
import { useRef, useState } from 'react';

function FaqItem({ title, children, open, onToggle }) {
  const bodyRef = useRef(null);
  return (
    <div className="border-b border-neutral-200">
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-neutral-900">
        {title}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-300 transition-transform duration-300" style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }} aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg>
        </span>
      </button>
      <div className="overflow-hidden transition-[height] duration-500 ease-out" style={{ height: open ? bodyRef.current?.scrollHeight : 0 }}>
        <p ref={bodyRef} className="pb-6 pr-8 text-sm leading-relaxed text-neutral-600">{children}</p>
      </div>
    </div>
  );
}

export default function FaqSplit({
  eyebrow = 'FAQ',
  title = 'Questions, answered',
  description = 'Can’t find what you’re looking for? Email us — a human replies within a day.',
  cta = { label: 'Ask a question', href: 'mailto:hello@stackarif.vercel.app' },
  items = [
    { title: 'How long does a typical site take?', content: 'Marketing sites ship in 3–5 weeks. E-commerce and product work runs 6–10 weeks depending on scope. You get a fixed timeline before we start — and weekly live previews after.' },
    { title: 'What do you need from us to start?', content: 'One 60-minute kickoff call and access to your brand assets. If you don’t have assets yet, we’ll create them as the first milestone.' },
    { title: 'Do you work with our stack?', content: 'We build in React/TypeScript by default, but we also ship on Next.js, Astro and plain static stacks. The handoff is documented either way.' },
    { title: 'What happens after launch?', content: 'Every project includes 30 days of fixes. After that, care plans cover hosting, updates, monitoring and a guaranteed response time.' },
    { title: 'Can you redesign our existing site?', content: 'Yes — roughly half our work is redesigns. We audit what’s working, preserve your SEO equity, and migrate page by page.' },
  ],
  className = '',
  style,
}) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.4fr] lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-neutral-600">{description}</p>
          <a href={cta.href} className="mt-7 inline-block rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700">{cta.label}</a>
        </div>
        <div className="border-t border-neutral-200">
          {items.map((item, i) => (
            <FaqItem key={item.title} title={item.title} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}>
              {item.content}
            </FaqItem>
          ))}
        </div>
      </div>
    </section>
  );
}
