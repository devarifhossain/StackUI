// ExpandButton — label stretches while a second label rolls in on hover.
// Copy-paste ready: React only, no dependencies.
export default function ExpandButton({
  children = 'Learn more',
  href = '#',
  className = '',
  style,
}) {
  return (
    <a
      href={href}
      className={`group inline-flex h-12 items-center overflow-hidden rounded-full border border-neutral-900 px-7 text-sm font-medium text-neutral-900 transition-colors duration-500 hover:bg-neutral-900 hover:text-white ${className}`}
      style={style}
    >
      <span className="relative block h-5 overflow-hidden">
        <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-5">
          {children}
        </span>
        <span className="absolute left-0 top-5 block transition-transform duration-500 ease-out group-hover:-translate-y-5">
          {children}
        </span>
      </span>
    </a>
  );
}
