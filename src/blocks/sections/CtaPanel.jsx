// CtaPanel — dark rounded call-to-action with giant type and dual buttons.
// Copy-paste ready: React only, no dependencies.
export default function CtaPanel({
  title = 'Let’s build yours.',
  highlight = 'yours.',
  description = 'Tell us where you want to be in twelve months. We’ll reply within one business day with a plan, a timeline and a fixed price.',
  primaryCta = { label: 'Start a project', href: '#contact' },
  secondaryCta = { label: 'Book a 20-min call', href: '#contact' },
  className = '',
  style,
}) {
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : [title];
  return (
    <section className={`bg-white px-6 py-20 lg:py-28 ${className}`} style={style}>
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-neutral-950 px-6 py-20 text-center text-white lg:py-28">
        {/* soft glows */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-5xl font-light leading-[1.05] tracking-tight lg:text-7xl">
            {parts.map((part, i) => (
              <span key={i}>
                {part}
                {i < parts.length - 1 && <em className="font-serif italic text-neutral-400">{highlight}</em>}
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-300">{description}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={primaryCta.href} className="rounded-full bg-white px-7 py-3.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200">
              {primaryCta.label}
            </a>
            <a href={secondaryCta.href} className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10">
              {secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
