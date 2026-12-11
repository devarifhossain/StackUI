// FaqHighlight — question list left; the selected answer displays big on the right.
// Copy-paste ready: React only, no dependencies.
import { useState } from 'react';

export default function FaqHighlight({
  eyebrow = 'FAQ',
  title = 'Pick a question',
  items = [
    { title: 'How much does a site cost?', content: 'Most marketing sites land between $5k–$15k fixed. You approve a fixed quote before kickoff — the number doesn’t move because a meeting ran long.', meta: 'Typical range · fixed quote' },
    { title: 'How long until launch?', content: 'Three to five weeks for a marketing site, six to ten for e-commerce. You get a live preview link in week one and a launch date in writing.', meta: '3–5 weeks · weekly previews' },
    { title: 'Who owns the code?', content: 'You do — repository, tokens, fonts and all. We hand over docs your next developer will thank us for. No licence traps, ever.', meta: 'Full handover · documented' },
    { title: 'What if we don’t like the design?', content: 'You react to real pages, not mockups, so surprises are rare. Two structured revision rounds are included in every build.', meta: '2 revision rounds included' },
    { title: 'Can you maintain it after?', content: 'Yes — care plans from $99/mo cover hosting, updates, backups and a guaranteed response time. Or take the docs and run it yourself.', meta: 'Care plans from $99/mo' },
  ],
  className = '',
  style,
}) {
  const [index, setIndex] = useState(0);
  const active = items[index];
  return (
    <section className={`bg-neutral-950 text-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-light tracking-tight lg:text-5xl">{title}</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <ul className="space-y-1" role="tablist" aria-label="Questions">
            {items.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  onClick={() => setIndex(i)}
                  className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left text-base transition-all duration-300 ${i === index ? 'bg-white text-neutral-950' : 'text-neutral-300 hover:bg-white/10 hover:text-white'}`}
                >
                  <span className={`font-mono text-xs ${i === index ? 'text-neutral-400' : 'text-neutral-500'}`}>0{i + 1}</span>
                  <span className="font-medium">{item.title}</span>
                  <span aria-hidden="true" className="ml-auto transition-transform duration-300" style={{ transform: i === index ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
                </button>
              </li>
            ))}
          </ul>
          <div key={index} className="flex flex-col justify-center rounded-3xl border border-white/10 bg-white/5 p-8 lg:p-12" style={{ animation: 'fadeInOpacity .45s ease both' }}>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">{active.meta}</p>
            <h3 className="mt-4 text-3xl font-light leading-snug tracking-tight">{active.title}</h3>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-neutral-300">{active.content}</p>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeInOpacity { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
    </section>
  );
}
