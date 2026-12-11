// AboutStatement — scroll-filled manifesto statement with an eyebrow label.
// Self-contained (fill-on-scroll logic included). React only, no dependencies.
import { useEffect, useRef, useState } from 'react';

export default function AboutStatement({
  eyebrow = 'About the studio',
  text = 'We are a twelve-person studio in Dhaka and Berlin. We design and build websites the slow way — carefully — so they can move fast for years.',
  className = '',
  style,
}) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - rect.top) / (rect.height + vh * 0.35);
      setProgress(Math.min(Math.max(p, 0), 1));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const filled = Math.floor(progress * words.length);

  return (
    <section className={`bg-white ${className}`} style={style}>
      <div className="mx-auto max-w-4xl px-6 py-20 lg:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">{eyebrow}</p>
        <p ref={ref} className="mt-6 text-3xl font-light leading-snug tracking-tight lg:text-[2.75rem]">
          {words.map((word, i) => (
            <span
              key={i}
              style={{
                color: i < filled ? '#171717' : 'rgba(23,23,23,0.18)',
                transition: 'color .35s ease',
              }}
            >
              {word}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
