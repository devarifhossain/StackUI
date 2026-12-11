import { href } from '../lib/router.js';

const KIND_LABEL = {
  section: 'Section', component: 'Component', effect: 'Animation', loader: 'Loader', kit: 'Kit',
};

export function Badges({ item }) {
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      <span className="rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white">
        {KIND_LABEL[item.kind] || item.kind}
      </span>
      <span className="rounded-full border border-neutral-300 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-neutral-600">
        {item.category}
      </span>
      <span className="rounded-full border border-neutral-300 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-neutral-600">
        {item.perf} perf
      </span>
      {item.mobileOk && (
        <span className="rounded-full border border-neutral-300 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-neutral-600">
          Mobile OK
        </span>
      )}
    </span>
  );
}

/** Catalogue tile linking to the block page. */
export default function BlockCard({ item }) {
  return (
    <a
      href={href(`/item/${item.id}`)}
      className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-400 hover:shadow-lg"
    >
      <Badges item={item} />
      <h3 className="mt-4 text-lg font-medium tracking-tight text-neutral-900 group-hover:underline group-hover:underline-offset-4">
        {item.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">{item.description}</p>
      <p className="mt-5 flex items-center justify-between text-xs text-neutral-500">
        <span className="font-mono">{item.codeFile}</span>
        <span className="font-medium text-neutral-900">View code →</span>
      </p>
    </a>
  );
}
