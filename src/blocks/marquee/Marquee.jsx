// Marquee — infinite scrolling row. Pause on hover, duplicate content for a seamless loop.
// Copy-paste ready: React only, no dependencies.
// NOTE: uses the `marquee-horizontal` keyframes — add them to your CSS (included below).
/*
@keyframes marquee-horizontal {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
*/
import { Children } from 'react';

export default function Marquee({
  children,
  speed = 32,             // seconds per loop
  reverse = false,
  pauseOnHover = true,
  className = '',
  style,
}) {
  const items = Children.toArray(children);
  return (
    <div
      className={`group/marquee overflow-hidden ${className}`}
      style={style}
    >
      <div
        className="flex w-max items-center gap-10 pr-10"
        style={{
          animation: `${reverse ? 'marquee-horizontal-reverse' : 'marquee-horizontal'} ${speed}s linear infinite`,
          animationPlayState: 'running',
        }}
        onMouseEnter={(e) => { if (pauseOnHover) e.currentTarget.style.animationPlayState = 'paused'; }}
        onMouseLeave={(e) => { e.currentTarget.style.animationPlayState = 'running'; }}
      >
        {[...items, ...items].map((child, i) => (
          <div key={i} className="flex shrink-0 items-center" aria-hidden={i >= items.length}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
