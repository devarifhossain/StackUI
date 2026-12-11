# Stack UI — copy-paste React component documentation

By **Arif Hossain** · https://stackarif.vercel.app/

A documentation website where every block (section, component, animation, loader, kit)
renders **live**, and the code behind the preview is the exact code visitors copy into
their own React app. Design mirrors the Webild MCP catalogue (minimal index cards,
`156 sections · 800 library items · 45 animations`), with the extra **Show code → Copy**
option on every block page.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/ — deploy anywhere (hash routing, no rewrites)
```

## How it works

- **`src/blocks/`** — the copy-paste files. Each is a self-contained React component
  (React only, Tailwind utility classes, CSS keyframes noted in-file).
- **`src/data/catalog.jsx`** — the registry. Each entry imports its block twice:
  as a component (live preview) and as raw text (`?raw`) for the Code tab.
  *Preview and copied code can never drift.*
- **`src/pages/ItemPage.jsx`** — Preview / Code / Usage & install / Props tabs,
  with Copy-code and Download buttons plus a Desktop/Mobile preview toggle.
- **Routing** is hash-based (`#/`, `#/catalog/sections`, `#/item/magnetic-button`, `#/docs`)
  so the build is deploy-anywhere static files.

## Adding a block (30 seconds)

1. Drop a self-contained `.jsx` in `src/blocks/<group>/`.
2. Add one registry entry in `src/data/catalog.jsx` (component + `?raw` code + meta).
3. Done — it gets a preview page, code tab, copy/download, search and catalogue card.

Full walkthrough: the in-site **Docs** page (`#/docs` → “Add your own block”).

## Kits & palettes

Blocks read CSS variables (`--background`, `--primary`, `--accent`, …).
Copying a Kit from `#/catalog/kits` onto `:root` re-skins every block at once.

## Roadmap

Phase 1 (this starter): docs shell + copy UX + first blocks in every catalogue.
Phase 2: fill the 156-section taxonomy. Phase 3: animation depth. Phase 4: kit builder.
See `../OVERVIEW.md` for the full plan and the Webild taxonomy this mirrors.
