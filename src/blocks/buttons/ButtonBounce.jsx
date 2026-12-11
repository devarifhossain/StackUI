// ButtonBounce — springy press: scales down on tap, overshoots back on release.
// Copy-paste ready: React only, no dependencies.
import { useState } from 'react';

export default function ButtonBounce({
  children = 'Press me',
  href = '#',
  className = '',
  style,
}) {
  const [pressed, setPressed] = useState(false);
  return (
    <a
      href={href}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      className={`inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-medium text-white shadow-lg hover:bg-neutral-700 ${className}`}
      style={{
        ...style,
        transform: pressed ? 'scale(0.92)' : 'scale(1)',
        transition: pressed
          ? 'transform .12s ease-in, background-color .3s'
          : 'transform .45s cubic-bezier(.34,1.8,.5,1), background-color .3s',
      }}
    >
      {children}
    </a>
  );
}
