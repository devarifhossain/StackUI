// MagneticButton — the button gently follows the cursor inside it, then springs back.
// Copy-paste ready: React only, no dependencies.
import { useRef, useState } from 'react';

export default function MagneticButton({
  children = 'Get started',
  href = '#',
  strength = 0.35,    // how far the button follows the cursor (0–1)
  className = 'bg-neutral-900 text-white hover:bg-neutral-700',
  style,
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function onMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * strength,
      y: (e.clientY - (rect.top + rect.height / 2)) * strength,
    });
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 ${className}`}
      style={{
        ...style,
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transitionProperty: 'transform, background-color',
        transitionDuration: offset.x || offset.y ? '0.1s' : '0.45s',
        transitionTimingFunction: 'cubic-bezier(.22,1,.36,1)',
      }}
    >
      {children}
    </a>
  );
}
