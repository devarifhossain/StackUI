// StatementMarquee — giant scrolling words band with outlined alternating words.
// Copy-paste ready: React only, no dependencies.
// NOTE: uses the `marquee-horizontal` keyframes — add them to your CSS (included below).
/*
@keyframes marquee-horizontal {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
*/
export default function StatementMarquee({
  words = ['Design', 'Motion', 'Code', 'Ship', 'Repeat'],
  speed = 26,
  dark = false,
  className = '',
  style,
}) {
  const doubled = [...words, ...words];
  return (
    <section className={`overflow-hidden py-14 lg:py-20 ${dark ? 'bg-neutral-950' : 'bg-white'} ${className}`} style={style} aria-label={words.join(', ')}>
      <div className="flex w-max items-center gap-8 pr-8 hover:[animation-play-state:paused]" style={{ animation: `marquee-horizontal ${speed}s linear infinite` }}>
        {doubled.map((w, i) => (
          <span key={i} className="flex shrink-0 items-center gap-8" aria-hidden={i >= words.length}>
            <span
              className={`whitespace-nowrap font-light tracking-tight ${dark ? 'text-white' : 'text-neutral-900'}`}
              style={{
                fontSize: 'clamp(3rem, 9vw, 7.5rem)',
                lineHeight: 1,
                WebkitTextStroke: i % 2 ? (dark ? '1px rgba(255,255,255,.85)' : '1px rgba(23,23,23,.85)') : undefined,
                color: i % 2 ? 'transparent' : undefined,
              }}
            >
              {w}
            </span>
            <span aria-hidden="true" className={`text-2xl ${dark ? 'text-neutral-600' : 'text-neutral-300'}`}>✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
