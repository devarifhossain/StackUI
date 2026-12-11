// ContactInfoCards — three contact method cards + response-time promise, no form.
// Copy-paste ready: React only, no dependencies.
const ICONS = {
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  phone: 'M5 4h4l2 5-3 2a13 13 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z',
  pin: 'M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  chat: 'M21 12a8 8 0 01-8 8H4l-1 1V12a8 8 0 018-8h2a8 8 0 018 8z',
};

export default function ContactInfoCards({
  eyebrow = 'Contact',
  title = 'Pick your channel',
  description = 'No forms to fill, no ticket numbers. The fastest reply usually comes from email.',
  cards = [
    { icon: 'mail', title: 'Email', value: 'hello@stackarif.vercel.app', note: 'Best for project briefs & files', href: 'mailto:hello@stackarif.vercel.app' },
    { icon: 'phone', title: 'Phone / WhatsApp', value: '+880 1XXX-XXXXXX', note: 'Mon–Sat, 9:00–19:00 GMT+6', href: 'tel:+8801000000000' },
    { icon: 'pin', title: 'Studios', value: 'Dhaka · Berlin', note: 'Visits by appointment', href: '#studio' },
    { icon: 'chat', title: 'Book a call', value: '20 minutes, no pitch', note: 'Pick a slot, bring questions', href: '#contact' },
  ],
  className = '',
  style,
}) {
  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          <p className="mt-4 leading-relaxed text-neutral-600">{description}</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <a key={c.title} href={c.href} className="group rounded-3xl border border-neutral-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-900 hover:shadow-xl">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-900 text-white transition-transform duration-300 group-hover:scale-110">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[c.icon] || ICONS.mail} /></svg>
              </span>
              <h3 className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">{c.title}</h3>
              <p className="mt-1.5 text-base font-medium text-neutral-900 group-hover:underline group-hover:underline-offset-4">{c.value}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{c.note}</p>
            </a>
          ))}
        </div>
        <p className="mt-10 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-neutral-600">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          Average first reply: <strong className="font-medium text-neutral-900">3 hours 12 minutes</strong> (last 90 days)
        </p>
      </div>
    </section>
  );
}
