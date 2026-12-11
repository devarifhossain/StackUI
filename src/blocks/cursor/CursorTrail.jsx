// CursorTrail — soft dots trail inside the container and fade as the cursor moves on.
// Copy-paste ready: React only, no dependencies.
import { useRef, useState } from 'react';

export default function CursorTrail({
  children,
  color = '#171717',
  size = 14,
  throttle = 32,          // ms between spawned dots
  className = '',
  style,
}) {
  const ref = useRef(null);
  const last = useRef(0);
  const idRef = useRef(0);
  const [dots, setDots] = useState([]);

  function onMove(e) {
    const now = performance.now();
    if (now - last.current < throttle) return;
    last.current = now;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dot = { id: ++idRef.current, x: e.clientX - rect.left, y: e.clientY - rect.top };
    setDots((d) => [...d.slice(-24), dot]);
    setTimeout(() => setDots((d) => d.filter((x) => x.id !== dot.id)), 700);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`relative ${className}`}
      style={style}
      aria-hidden="true"
    >
      {dots.map((d) => (
        <span
          key={d.id}
          className="pointer-events-none absolute z-10 rounded-full"
          style={{
            left: d.x - size / 2,
            top: d.y - size / 2,
            width: size,
            height: size,
            background: color,
            animation: 'trailFade .7s ease-out forwards',
          }}
        />
      ))}
      <div className="relative">{children}</div>
      <style>{`@keyframes trailFade { from { opacity: .55; transform: scale(1); } to { opacity: 0; transform: scale(.2); } }`}</style>
    </div>
  );
}
