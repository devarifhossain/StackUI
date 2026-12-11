// TextFillOnScroll — words fill from muted to solid as you scroll through the block.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useRef, useState } from 'react';

export default function TextFillOnScroll({
  text = 'We believe great websites are not decorated — they are engineered, word by word, pixel by pixel, until the whole story feels effortless.',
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
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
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
    <p
      ref={ref}
      className={`text-3xl font-light leading-snug tracking-tight lg:text-5xl ${className}`}
      style={style}
    >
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
  );
}
