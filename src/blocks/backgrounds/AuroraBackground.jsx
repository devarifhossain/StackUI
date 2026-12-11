// AuroraBackground — soft drifting colour blobs. Drop it inside any relative section.
// Copy-paste ready: React only, no dependencies.
// NOTE: uses the `animate-aurora` keyframes — add them to your CSS (included below).
/*
@keyframes aurora {
  0% { transform: translate(0%, 0%) rotate(0deg) scale(1); }
  50% { transform: translate(12%, -18%) rotate(40deg) scale(1.15); }
  100% { transform: translate(0%, 0%) rotate(0deg) scale(1); }
}
.animate-aurora { animation: aurora 14s ease-in-out infinite; }
*/
export default function AuroraBackground({
  colors = ['#93c5fd', '#c4b5fd', '#f9a8d4'],
  opacity = 0.55,
  className = '',
  style,
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={style}
    >
      {colors.map((color, i) => (
        <div
          key={color}
          className="animate-aurora absolute rounded-full blur-3xl"
          style={{
            background: color,
            opacity,
            width: `${55 - i * 8}%`,
            height: `${55 - i * 8}%`,
            left: `${i * 22}%`,
            top: `${(i % 2) * 35}%`,
            animationDelay: `${i * -4}s`,
            animationDuration: `${12 + i * 3}s`,
          }}
        />
      ))}
    </div>
  );
}
