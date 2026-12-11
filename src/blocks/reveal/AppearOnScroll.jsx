// AppearOnScroll — reveals children when they enter the viewport.
// Copy-paste ready: React only, no dependencies. Style with Tailwind or inline styles.
import { useEffect, useRef, useState } from 'react';

export default function AppearOnScroll({
  children,
  delay = 0,          // ms before the transition starts
  distance = 28,      // px the content rises from
  blur = true,        // unblur while appearing
  once = true,        // animate only the first time
  className = '',
  style,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) io.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : `translateY(${distance}px)`,
        filter: blur ? (visible ? 'blur(0px)' : 'blur(6px)') : undefined,
        transition: `opacity .8s cubic-bezier(.22,1,.36,1) ${delay}ms, transform .8s cubic-bezier(.22,1,.36,1) ${delay}ms, filter .8s ease ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}
