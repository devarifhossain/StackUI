// FooterMinimal — quiet centred footer: brand, nav row, copyright.
// Copy-paste ready: React only, no dependencies.
export default function FooterMinimal({
  brand = 'Stack',
  links = ['About', 'Work', 'Services', 'Journal', 'Contact'],
  email = 'hello@stackarif.vercel.app',
  year = new Date().getFullYear(),
  className = '',
  style,
}) {
  return (
    <footer className={`border-t border-neutral-200 bg-white ${className}`} style={style}>
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-14 text-center">
        <a href="#" className="text-xl font-semibold tracking-tight text-neutral-900">
          {brand}<span className="text-neutral-400">.</span>
        </a>
        <p className="mt-3 text-sm text-neutral-500">Design studio for the web.</p>
        <nav className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3" aria-label="Footer">
          {links.map((l) => (
            <a key={l} href="#" className="text-sm text-neutral-600 transition-colors hover:text-neutral-950">{l}</a>
          ))}
        </nav>
        <a href={`mailto:${email}`} className="mt-8 text-sm font-medium text-neutral-900 underline-offset-4 hover:underline">{email}</a>
        <div className="mt-10 flex w-full flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-6 text-xs text-neutral-400">
          <p>© {year} {brand} Studio. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#" className="transition-colors hover:text-neutral-900">Privacy</a>
            <a href="#" className="transition-colors hover:text-neutral-900">Terms</a>
            <a href="#" className="transition-colors hover:text-neutral-900">Back to top ↑</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
