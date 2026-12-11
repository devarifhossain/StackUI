// ButtonFill — colour floods in from the left on hover, label flips to white.
// Copy-paste ready: React only, no dependencies.
export default function ButtonFill({
  children = 'Hover to fill',
  href = '#',
  fill = '#171717',
  className = '',
  style,
}) {
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-neutral-900 px-7 py-3 text-sm font-medium text-neutral-900 ${className}`}
      style={style}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-0 transition-all duration-500 ease-out group-hover:w-full"
        style={{ background: fill }}
      />
      <span className="relative transition-colors duration-300 group-hover:text-white">{children}</span>
      <span aria-hidden="true" className="relative transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">→</span>
    </a>
  );
}
