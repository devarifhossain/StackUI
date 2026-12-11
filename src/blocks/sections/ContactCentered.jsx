// ContactCentered — centred contact card with quick chips and a compact form.
// Copy-paste ready: React only, no dependencies. Wire `onSubmit` to your API.
import { useState } from 'react';

export default function ContactCentered({
  eyebrow = 'Say hello',
  title = 'Start with a two-line email',
  description = 'The form below drops straight into our inbox. Rather talk? Book a 20-minute call instead.',
  quickReplies = ['New website', 'Redesign', 'E-commerce', 'Just a question'],
  onSubmit,
  className = '',
  style,
}) {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState(quickReplies[0]);
  const inputCls = 'w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900';

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit?.(new FormData(e.currentTarget));
    setSent(true);
  }

  return (
    <section className={`bg-gradient-to-b from-neutral-50 to-white ${className}`} style={style}>
      <div className="mx-auto max-w-2xl px-6 py-20 text-center lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">{eyebrow}</p>
        <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-neutral-600">{description}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Topic">
          {quickReplies.map((t) => (
            <button key={t} type="button" onClick={() => setTopic(t)} aria-pressed={topic === t} className={`rounded-full px-4 py-2 text-sm transition-colors ${topic === t ? 'bg-neutral-900 text-white' : 'border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900'}`}>{t}</button>
          ))}
        </div>

        {sent ? (
          <div className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50 px-8 py-12">
            <p className="text-2xl font-light text-neutral-900">Thanks — we got it.</p>
            <p className="mt-2 text-sm text-neutral-600">A human (probably Arif) replies within one business day.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-6 rounded-full border border-emerald-300 bg-white px-5 py-2 text-sm font-medium text-emerald-800 transition-colors hover:border-emerald-500">Write another</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 rounded-3xl border border-neutral-200 bg-white p-7 text-left shadow-xl lg:p-9">
            <input type="hidden" name="topic" value={topic} />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-neutral-900">
                Name *
                <input required name="name" autoComplete="name" placeholder="Jane Cooper" className={`${inputCls} mt-2`} />
              </label>
              <label className="block text-sm font-medium text-neutral-900">
                Email *
                <input required type="email" name="email" autoComplete="email" placeholder="jane@company.com" className={`${inputCls} mt-2`} />
              </label>
            </div>
            <label className="mt-4 block text-sm font-medium text-neutral-900">
              Message *
              <textarea required name="message" rows={4} placeholder={`Tell us about your ${topic.toLowerCase()}…`} className={`${inputCls} mt-2 resize-none`} />
            </label>
            <button type="submit" className="mt-6 w-full rounded-full bg-neutral-900 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700">
              Send — {topic}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
