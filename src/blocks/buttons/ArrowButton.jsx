// ArrowButton — pill button whose arrow slides out on hover.
// Copy-paste ready: React only, no dependencies.
export default function ArrowButton({
  children = 'Explore',
  href = '#',
  className = '',
  style,
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 overflow-hidden rounded-full bg-neutral-900 py-2 pl-6 pr-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-neutral-700 ${className}`}
      style={style}
    >
      <span>{children}</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-900 transition-transform duration-300 group-hover:rotate-45">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      </span>
    </a>
  );
}
