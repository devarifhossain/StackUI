// AnimatedCounter — counts up when scrolled into view, with prefix/suffix/decimals.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({
  to = 212,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1500,
  className = '',
  style,
}) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started.current) return;
      started.current = true;
      const t0 = performance.now();
      let raf;
      const tick = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        setValue((1 - Math.pow(1 - p, 3)) * to);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  const formatted = value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={`tabular-nums ${className}`} style={style}>
      {prefix}{formatted}{suffix}
    </span>
  );
}
