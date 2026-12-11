// ContactBar — slim email-capture band: headline left, inline email form right.
// Copy-paste ready: React only, no dependencies.
import { useState } from 'react';

export default function ContactBar({
  title = 'Get the studio letter',
  description = 'One thoughtful email a month: teardown of a great site, one pattern, zero fluff.',
  placeholder = 'you@company.com',
  buttonLabel = 'Subscribe',
  onSubmit,
  dark = true,
  className = '',
  style,
}) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit?.(email);
    setDone(true);
  }

  return (
    <section className={`${dark ? 'bg-neutral-950 text-white' : 'border-y border-neutral-200 bg-white text-neutral-900'} ${className}`} style={style}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-6 py-12">
        <div className="min-w-[260px] flex-1">
          <h2 className="text-2xl font-light tracking-tight lg:text-3xl">{title}</h2>
          <p className={`mt-2 max-w-md text-sm leading-relaxed ${dark ? 'text-neutral-400' : 'text-neutral-600'}`}>{description}</p>
        </div>
        {done ? (
          <p className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-3 text-sm font-medium text-emerald-300">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
            You’re in — first letter lands soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex w-full max-w-md items-center gap-2">
            <label className="sr-only" htmlFor="contact-bar-email">Email address</label>
            <input
              id="contact-bar-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              className={`min-w-0 flex-1 rounded-full border px-5 py-3 text-sm outline-none transition-colors ${
                dark
                  ? 'border-white/20 bg-white/5 text-white placeholder:text-neutral-500 focus:border-white/60'
                  : 'border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900'
              }`}
            />
            <button type="submit" className={`shrink-0 rounded-full px-6 py-3 text-sm font-medium transition-colors ${dark ? 'bg-white text-neutral-900 hover:bg-neutral-200' : 'bg-neutral-900 text-white hover:bg-neutral-700'}`}>
              {buttonLabel}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
