import { useState } from 'react';
import { copyText, downloadText } from '../lib/copy.js';

/**
 * Code pane with filename header, Copy and Download actions.
 * This is the "show code" option on every block page.
 */
export default function CodeBlock({ code, filename = 'Component.jsx', language = 'jsx', maxHeight = 560 }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    await copyText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100">
      <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-900/70 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </span>
        <span className="ml-2 font-mono text-xs text-zinc-400">{filename}</span>
        <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-zinc-400">{language}</span>
        <span className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => downloadText(filename, code)}
            className="rounded-full border border-zinc-700 px-3 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-400 hover:text-white"
          >
            ↓ Download
          </button>
          <button
            type="button"
            onClick={onCopy}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              copied ? 'bg-emerald-500 text-white' : 'bg-white text-zinc-900 hover:bg-zinc-200'
            }`}
          >
            {copied ? '✓ Copied!' : '⧉ Copy code'}
          </button>
        </span>
      </div>
      <pre
        className="code-scroll overflow-auto p-5 font-mono text-[13px] leading-relaxed"
        style={{ maxHeight }}
        tabIndex={0}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
