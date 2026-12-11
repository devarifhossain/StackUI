// WordReveal — words rise and unblur one after another when scrolled into view.
// Copy-paste ready: React only, no dependencies.
import { useEffect, useRef, useState } from 'react';

export default function WordReveal({
  text = 'Great sites are not decorated. They are argued into existence, word by word, until every sentence earns its scroll.',
  stagger = 60,           // ms between words
  className = '',
  style,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <span
            className="inline-block"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(110%)',
              filter: visible ? 'blur(0px)' : 'blur(4px)',
              transition: `transform .7s cubic-bezier(.22,1,.36,1) ${i * stagger}ms, opacity .7s ease ${i * stagger}ms, filter .7s ease ${i * stagger}ms`,
            }}
          >
            {word}&nbsp;
          </span>
        </span>
      ))}
    </p>
  );
}
