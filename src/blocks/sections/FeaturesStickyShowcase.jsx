// FeaturesStickyShowcase — sticky heading left; feature rows scroll and stack on the right.
// Copy-paste ready: React only, no dependencies.
export default function FeaturesStickyShowcase({
  eyebrow = 'Why teams switch',
  title = 'Built like a product, not a brochure',
  description = 'Every build ships with the unglamorous parts already handled — analytics, SEO meta, performance budgets and a CMS your team can actually edit.',
  cta = { label: 'See a live build', href: '#work' },
  features = [
    { title: 'Performance budgets, enforced', description: 'We set a JS and image budget per page in CI. Builds fail before your visitors pay for bloat.', stat: '<1s', statLabel: 'Median LCP' },
    { title: 'Editable everything', description: 'Headlines, sections and imagery live in a CMS with guardrails — editors can’t break the design by accident.', stat: '100%', statLabel: 'Sections editable' },
    { title: 'Measured launches', description: 'Every launch ships with a dashboard: conversion, speed and the three metrics we agreed mattered.', stat: '90d', statLabel: 'Optimisation window' },
    { title: 'Handover you keep', description: 'Tokens, components and documentation your team owns outright. No licence trap, no hostage hosting.', stat: '0', statLabel: 'Lock-ins' },
  ],
  className = '',
  style,
}) {
  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.3fr] lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-light leading-tight tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-neutral-600">{description}</p>
          <a href={cta.href} className="mt-7 inline-block rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700">{cta.label}</a>
        </div>
        <div className="space-y-4">
          {features.map((f, i) => (
            <article key={f.title} className="sticky rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm lg:p-10" style={{ top: `calc(96px + ${i * 14}px)` }}>
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-md">
                  <p className="font-mono text-xs text-neutral-400">0{i + 1}</p>
                  <h3 className="mt-2 text-2xl font-light tracking-tight text-neutral-900">{f.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">{f.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-light tracking-tight text-neutral-900">{f.stat}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-neutral-500">{f.statLabel}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
