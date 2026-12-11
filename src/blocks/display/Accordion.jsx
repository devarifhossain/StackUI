// Accordion — accessible FAQ accordion with a smooth height animation.
// Copy-paste ready: React only, no dependencies.
import { useRef, useState } from 'react';

function Item({ title, children, open, onToggle }) {
  const bodyRef = useRef(null);
  return (
    <div className="border-b border-neutral-200">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-neutral-900"
      >
        {title}
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-300 transition-transform duration-300"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
          aria-hidden="true"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M12 4v16M4 12h16" />
          </svg>
        </span>
      </button>
      <div
        ref={bodyRef}
        className="overflow-hidden transition-[height] duration-500 ease-out"
        style={{ height: open ? bodyRef.current?.scrollHeight : 0 }}
      >
        <p className="pb-6 pr-10 text-sm leading-relaxed text-neutral-600">{children}</p>
      </div>
    </div>
  );
}

export default function Accordion({
  items = [
    { title: 'How do I use a block?', content: 'Open any block, press Copy code, paste the file into your React app, then import it like a normal component.' },
    { title: 'Do I need Tailwind?', content: 'Most blocks use Tailwind utility classes. The docs note it per block — if your app has no Tailwind, swap the classes for your own styles.' },
    { title: 'Can I change the colours?', content: 'Yes. Blocks read CSS variables such as --background and --accent. Copy a Kit palette onto :root to re-skin everything at once.' },
  ],
  defaultOpen = 0,
  className = '',
  style,
}) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  return (
    <div className={className} style={style}>
      {items.map((item, i) => (
        <Item
          key={item.title}
          title={item.title}
          open={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
        >
          {item.content}
        </Item>
      ))}
    </div>
  );
}
