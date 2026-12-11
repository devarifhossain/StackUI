// NoiseOverlay — film-grain texture layer (inline SVG turbulence, no image asset).
// Copy-paste ready: React only, no dependencies.
export default function NoiseOverlay({
  opacity = 0.06,
  size = 180,             // tile size in px
  className = '',
  style,
}) {
  const uri = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E`;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        ...style,
        opacity,
        backgroundImage: `url("${uri}")`,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}
