// TiltCard — 3D tilt following the cursor, with a glare highlight. Resets on leave.
// Copy-paste ready: React only, no dependencies.
import { useRef, useState } from 'react';

export default function TiltCard({
  title = 'Tilt me',
  description = 'Move your cursor across the card — it leans toward you, glare and all.',
  image = 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1000&q=80',
  maxTilt = 10,           // degrees
  className = '',
  style,
}) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  function onMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - py) * maxTilt * 2, ry: (px - 0.5) * maxTilt * 2, gx: px * 100, gy: py * 100, active: true });
  }

  return (
    <div style={{ perspective: '900px', ...style }} className={className}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
        className="relative overflow-hidden rounded-3xl shadow-2xl"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.active ? 'transform .08s linear' : 'transform .6s cubic-bezier(.22,1,.36,1)',
          transformStyle: 'preserve-3d',
        }}
      >
        <img src={image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,.28), transparent 55%)`,
          }}
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 text-white" style={{ transform: 'translateZ(30px)' }}>
          <h3 className="text-xl font-medium tracking-tight">{title}</h3>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-white/75">{description}</p>
        </div>
      </div>
    </div>
  );
}
