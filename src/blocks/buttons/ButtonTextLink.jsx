// ButtonTextLink — inline text link with an animated underline and sliding arrow.
// Copy-paste ready: React only, no dependencies.
export default function ButtonTextLink({
  children = 'Read the docs',
  href = '#',
  className = '',
  style,
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[15px] font-medium text-neutral-900 ${className}`}
      style={style}
    >
      <span className="relative">
        {children}
        <span aria-hidden="true" className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-neutral-300 transition-transform duration-300" />
        <span aria-hidden="true" className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-neutral-900 transition-transform duration-500 ease-out group-hover:origin-left group-hover:scale-x-100" />
      </span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </a>
  );
}
