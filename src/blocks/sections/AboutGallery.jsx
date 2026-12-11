// AboutGallery — intro copy over a staggered photo collage with tilted polaroids.
// Copy-paste ready: React only, no dependencies.
const DEFAULT_PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80', caption: 'Launch week, Dhaka', rotate: '-2deg' },
  { src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80', caption: 'Client workshop', rotate: '1.5deg' },
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80', caption: 'Offsite, Cox’s Bazar', rotate: '-1deg' },
];

export default function AboutGallery({
  eyebrow = 'Inside the studio',
  title = 'Small team, loud group chat',
  body = 'We’re twelve designers, engineers and producers who share one calendar and too many opinions about line-height. The work is serious; the process is deliberately silly — sticky notes, demo Fridays and a rule that every launch gets cake.',
  stats = [
    { value: '12', label: 'People' },
    { value: '2', label: 'Cities' },
    { value: '47', label: 'Plants' },
  ],
  photos = DEFAULT_PHOTOS,
  className = '',
  style,
}) {
  return (
    <section className={`overflow-hidden bg-neutral-50 ${className}`} style={style}>
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
            <h2 className="mt-4 text-4xl font-light leading-tight tracking-tight text-neutral-900 lg:text-5xl">{title}</h2>
            <p className="mt-5 max-w-md leading-relaxed text-neutral-600">{body}</p>
            <dl className="mt-9 flex gap-10 border-t border-neutral-200 pt-7">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="text-3xl font-light text-neutral-900">{s.value}</dd>
                  <dt className="mt-1 text-xs uppercase tracking-widest text-neutral-500">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto grid h-[420px] w-full max-w-lg grid-cols-2 gap-4">
            {photos.map((p, i) => (
              <figure
                key={p.caption}
                className={`group overflow-hidden rounded-2xl bg-white p-2.5 pb-3 shadow-xl transition-transform duration-500 hover:rotate-0 hover:scale-[1.03] ${i === 0 ? 'col-span-2 rotate-[-1deg]' : i === 1 ? 'rotate-[2deg]' : 'rotate-[-2deg] translate-y-4'}`}
                style={{ transform: `rotate(${p.rotate})` }}
              >
                <img src={p.src} alt={p.caption} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
                <figcaption className="px-1 pt-2.5 text-center font-serif text-sm italic text-neutral-600">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
