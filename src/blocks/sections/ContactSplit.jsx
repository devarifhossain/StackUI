// ContactSplit — contact details left, working form right (front-end only, fires onSubmit).
// Copy-paste ready: React only, no dependencies. Wire `onSubmit` to your API/email service.
import { useState } from 'react';

export default function ContactSplit({
  eyebrow = 'Contact',
  title = 'Tell us about the project',
  description = 'Two paragraphs is plenty. We reply within one business day — usually faster.',
  details = [
    { label: 'Email', value: 'hello@stackarif.vercel.app', href: 'mailto:hello@stackarif.vercel.app' },
    { label: 'Phone', value: '+880 1XXX-XXXXXX', href: 'tel:+8801000000000' },
    { label: 'Studio', value: 'Dhaka · Berlin (remote worldwide)' },
  ],
  budgets = ['Under $5k', '$5k – $15k', '$15k – $50k', '$50k+'],
  onSubmit,
  className = '',
  style,
}) {
  const [sent, setSent] = useState(false);
  const [budget, setBudget] = useState(budgets[1]);

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit?.(new FormData(e.currentTarget));
    setSent(true);
  }

  const inputCls = 'w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900';

  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 lg:grid-cols-[1fr_1.1fr] lg:py-28">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          <p className="mt-4 max-w-md leading-relaxed text-neutral-600">{description}</p>
          <dl className="mt-10 space-y-6">
            {details.map((d) => (
              <div key={d.label} className="border-t border-neutral-200 pt-4">
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{d.label}</dt>
                <dd className="mt-1.5 text-base text-neutral-900">
                  {d.href ? <a className="underline-offset-4 hover:underline" href={d.href}>{d.value}</a> : d.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 flex items-center gap-2 text-sm text-neutral-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Currently booking — 2 slots left this quarter
          </p>
        </div>

        {sent ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-neutral-200 bg-white p-12 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
            </span>
            <h3 className="mt-5 text-2xl font-light text-neutral-900">Message received</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-600">Thanks — we’ll reply within one business day with next steps and a ballpark.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-6 rounded-full border border-neutral-300 px-5 py-2 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900">Send another</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm lg:p-9">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-neutral-900">
                Your name *
                <input required name="name" autoComplete="name" placeholder="Jane Cooper" className={`${inputCls} mt-2`} />
              </label>
              <label className="block text-sm font-medium text-neutral-900">
                Email *
                <input required type="email" name="email" autoComplete="email" placeholder="jane@company.com" className={`${inputCls} mt-2`} />
              </label>
            </div>
            <fieldset className="mt-6">
              <legend className="text-sm font-medium text-neutral-900">Budget</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {budgets.map((b) => (
                  <button key={b} type="button" onClick={() => setBudget(b)} aria-pressed={budget === b} className={`rounded-full px-4 py-2 text-sm transition-colors ${budget === b ? 'bg-neutral-900 text-white' : 'border border-neutral-300 text-neutral-700 hover:border-neutral-900'}`}>{b}</button>
                ))}
              </div>
              <input type="hidden" name="budget" value={budget} />
            </fieldset>
            <label className="mt-6 block text-sm font-medium text-neutral-900">
              About the project *
              <textarea required name="message" rows={5} placeholder="What are we building, and by when?" className={`${inputCls} mt-2 resize-none`} />
            </label>
            <button type="submit" className="mt-7 w-full rounded-full bg-neutral-900 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700">
              Send message →
            </button>
            <p className="mt-3 text-center text-xs text-neutral-500">No spam, no newsletters. A human replies.</p>
          </form>
        )}
      </div>
    </section>
  );
}
