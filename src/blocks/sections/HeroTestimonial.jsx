// HeroTestimonial — split hero with a floating testimonial card over the visual.
// Copy-paste ready: React only, no dependencies.
export default function HeroTestimonial({
  eyebrow = 'Case study — Northwind',
  title = 'The rebrand that doubled pipeline',
  description = 'Northwind came to us with a brochure site and a sales team inventing demos on calls. Ninety days later, the site does the qualifying.',
  primaryCta = { label: 'Read the case study', href: '#work' },
  quote = { text: 'Our board asked what changed. It was the website. Bookings are up 212% and support tickets about pricing dropped to zero.', name: 'Maya Chen', role: 'Head of Growth, Northwind', initials: 'MC' },
  image = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
  className = '',
  style,
}) {
  return (
    <section className={`bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium uppercase tracking-widest text-neutral-600">{eyebrow}</p>
          <h1 className="mt-6 text-5xl font-light leading-[1.05] tracking-tight text-neutral-900 lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-600">{description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={primaryCta.href} className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700">{primaryCta.label} →</a>
            <p className="text-sm text-neutral-500"><strong className="font-medium text-neutral-900">+212%</strong> bookings · <strong className="font-medium text-neutral-900">90 days</strong></p>
          </div>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img src={image} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </div>
          <figure className="absolute -bottom-8 left-5 right-5 rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl sm:left-8 sm:right-auto sm:max-w-sm">
            <div className="flex gap-0.5 text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (<svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" /></svg>))}
            </div>
            <blockquote className="mt-3 text-[15px] leading-relaxed text-neutral-800">“{quote.text}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white">{quote.initials}</span>
              <span>
                <span className="block text-sm font-medium text-neutral-900">{quote.name}</span>
                <span className="block text-xs text-neutral-500">{quote.role}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="h-10" aria-hidden="true" />
    </section>
  );
}
