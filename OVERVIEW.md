# Stack UI — Project Overview

**Author:** Arif Hossain · **Website:** https://stackarif.vercel.app/

**Goal:** a documentation website where users browse sections, components, animations
and loaders, see each one **live**, click **Show code**, and **copy-paste** the exact
file into their own React application.

Modelled on the Webild MCP catalogue (`webild-mcp-components.vercel.app`) analysed
previously — same minimal catalogue design — plus the code tab Webild doesn’t expose.

## Where things stand

| Catalogue | Webild target | Available in starter |
|---|---:|---:|
| Sections | 156 curated (Hero 37, Features 33, About 18, Testimonial 12, Footer 11, Contact 10, Product 8, FAQ 6, Pricing 6, Team 5, Metrics 3, Statement 3, Blog 2, Menu 1, Social Proof 1) | **51 — third variants added** (Hero 6, Features 7, About 4, Testimonial 4, Footer 4, Contact 4, Product 4, FAQ 3, Pricing 3, Team 3, Metrics 2, Statement 2, Blog 2, Menu 1, Social Proof 1, + CTA panel) |
| Components | Backgrounds 11 · Buttons 12 · Navbars 10 · Display | 13 (Buttons 6, Backgrounds 3, Navbars 3, Display 1) |
| Animation | 45 routes | **12** (Phase 3 depth: horizontal scroll, parallax, tilt, shuffle, cursor trail, word reveal, counter, confetti + core 4) |
| Loaders | 16 | 4 |
| Kits & palettes | 61 kits | 3 |
| Library (registry target) | 800 items | **83 registered** (51 sections + 13 components + 12 animations + 4 loaders + 3 kits) |

The starter deliberately ships a **working slice of every catalogue** with the full
taxonomy visible as a roadmap (chips/progress on the home and catalogue pages),
rather than 800 stubs. Blocks are added by dropping one file in `src/blocks/` and
one entry in the registry — see the in-site Docs page.

## The core idea (preview = code)

Each block file in `stack-ui/src/blocks/` is imported twice by the registry:

```js
import MagneticButton from '../blocks/buttons/MagneticButton.jsx';       // live preview
import magneticCode from '../blocks/buttons/MagneticButton.jsx?raw';     // copied code
```

So the copied code is **provably** the code running in the preview. Every block is
React-only (no extra npm dependencies); a few need CSS keyframes, which are documented
in a comment block at the top of the copied file.

## Pages

- `#/` — Overview: hero, live stats, Webild-style catalogue cards, searchable/filterable
  grid of all blocks, the 156-section roadmap, and “how copy-paste works”.
- `#/catalog/sections|components|animation|loaders|kits` — catalogue pages grouped by
  type (sections) or group (components), with local filtering and roadmap chips.
- `#/item/:id` — block page: **Preview** (Desktop/Mobile toggle) · **Code** (copy +
  download `.jsx`) · **Usage & install** (steps + import snippet) · **Props** table ·
  related blocks.
- `#/docs` — Getting started (Tailwind v4 + palette tokens), using a block, kits,
  “add your own block” walkthrough, project structure, roadmap.

## Design system

- Palette CSS variables on `:root` (`--background`, `--foreground`, `--card`,
  `--primary`, `--secondary`, `--muted`, `--accent`, `--deep`, `--border`, `--ring`)
  — the Webild kit-token pattern. Copying a Kit re-skins the whole site/app.
- Type: Inter Tight (display) + Inter (body) + JetBrains Mono (code).
- Catalogue cards echo Webild: square tiles, title + count, hover fade.

## Run / build / deploy

```bash
cd stack-ui
npm install
npm run dev     # local
npm run build   # → dist/, fully static (hash routing ⇒ no SPA rewrites needed)
```

Deploy `dist/` to Vercel, Netlify, GitHub Pages, or any static host.

## Roadmap

1. **Phase 1 — starter (done):** docs shell, copy/download UX, palette system,
   one working block per catalogue corner.
2. **Phase 2 — sections (in progress, 51/156):** first, second and third variants of the
   shipped, plus 3 more buttons, 2 navbars, a background and 2 loaders; next add
   third variants (hero billboard family, bento variants, product collections),
   remaining buttons/navbars/loaders, then animation depth (Phase 3).
3. **Phase 3 — animation depth (started, 12/45):** horizontal-scroll scrub, parallax,
   tilt/glare, shuffle deck, cursor trail, word reveal, counters and confetti shipped;
   next: pinned text-fill variants, magnetic/cursor effects, GSAP-flagged variants.
4. **Phase 4 — kits builder:** per-kit palettes, font presets, section presets
   (the `kit.json` model), plus “Export decisions” JSON for composition.
5. **Phase 5 — library scale-up:** grow the registry toward the 800-item target
   with verdict/perf/mobile metadata per item.
