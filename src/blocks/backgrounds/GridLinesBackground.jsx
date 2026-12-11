// GridLinesBackground — hairline blueprint grid with a soft centre fade.
// Copy-paste ready: React only, no dependencies.
export default function GridLinesBackground({
  lineColor = 'rgba(0,0,0,0.07)',
  size = 56,              // px between lines
  fade = true,            // fade the grid out at the edges
  className = '',
  style,
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        ...style,
        backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
        maskImage: fade
          ? 'radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%)'
          : undefined,
        WebkitMaskImage: fade
          ? 'radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%)'
          : undefined,
      }}
    />
  );
}
