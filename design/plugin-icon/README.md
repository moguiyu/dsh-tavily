# dsh-tavily — plugin icon studies

Five original icon directions for `@moguiyu/dsh-tavily`, drawn on the 36 × 36 grid DSH
uses for plugin artwork. They live outside the package until one is chosen.

**Preview:** [dark](overview-dark.png) · [light](overview-light.png) · [interactive sheet](preview.html)

The board shows every mark enlarged, at the actual 46 px row tile, and bare at 23 px.

## The brief in one line

Tavily is the "find it on the open web" layer: search, extract, map, crawl, and research,
with quiet resilience underneath. The mark should say *trusted retrieval* at a glance —
not keys, gauges, or a literal server rack. Each direction is one clear subject, not a
diagram of every capability.

## What DSH's documents require

From the installed `dsh-doc` skill (`references/host-plugin.md`, `references/artwork.md`):

- Expose the icon through a package-root `icon` field or a `./icon` export. The Plugins page
  reads it without activating the plugin. Use a package-relative path; absolute paths, URLs,
  and symlinks outside the package are rejected.
- SVG, PNG, JPEG, or WebP; **256 KiB max**. This package is a package-root plugin, so either
  a top-level `icon` field or an exported `./icon` works.
- SVG rules: **`width="36" height="36" viewBox="0 0 36 36"`**, transparent background, no
  baked-in tile, one dominant subject, restrained colour, flat fills or a short gradient.
  No glow, drop shadows, glossy highlights, or emoji. No scripts, event handlers, `<style>`,
  animation, `<image>`, or `foreignObject`. Lettering should be paths, not `<text>`.
- Alternative marks belong **outside the bundle directory**. When chosen, ship exactly one.

All five follow that contract. The tiles in the previews are mock DSH tiles and are not
part of any SVG.

## Shared visual language

The five studies share one system so they can be judged as directions, not as unrelated
sketches:

- **One idea per mark** — a lens, a prism, a pulse, a globe, or a stack; no feature laundry list.
- **A calm evergreen** runs from `#0C7D6A` to `#1BA389`; contrast stays between 3.04:1 and
  5.05:1 against the light and dark tile tones. A single **amber accent** `#C6812E` marks the
  point of discovery and stays at or above ~3.05:1 on both tiles. Folio's ivory spark sits
  inside its solid green sheet, so it does not rely on backdrop contrast.
- **Generous, optical geometry** — rounded caps and joins, 2.0–3.4 unit strokes, ink extents
  mostly 21–26 units. The exception is Prism's deliberately wide one-in/three-out gesture
  (28.4 units).
- **No borrowed brand assets.** Tavily's [brand guidelines](https://www.tavily.com/brand)
  reserve its logo/brand mark and ask that it not be modified. These are original semantic
  marks; none contains the official Tavily logo or wordmark.

## The five directions

| # | Direction | Idea | Strongest when | File |
|---|---|---|---|---|
| 01 | **Beacon** ★ | A lens frames a guiding star: search that ends in an answer. | You need the fastest read and the highest recall for "search". | [01-beacon.svg](01-beacon.svg) |
| 02 | **Prism** | One warm query enters; a fan of sources leaves. Search as refraction. | You want the most ownable mark and the "one query → many sources" story. | [02-prism.svg](02-prism.svg) |
| 03 | **Sonar** | Three widening pulses leave one origin: live discovery, wider each pass. | You want the lightest, most kinetic mark with the least ink. | [03-sonar.svg](03-sonar.svg) |
| 04 | **Atlas** | A wireframe globe inside the lens: the whole web, not one page. | You want the most descriptive and least abstract mark for mapping the web. | [04-atlas.svg](04-atlas.svg) |
| 05 | **Folio** | Retrieved pages stack into one research spark: depth made calm. | Research, extraction, and synthesis should lead the story. | [05-folio.svg](05-folio.svg) |

### Recommendation — 01 Beacon

Beacon wins on the job an icon actually has to do in a plugin list: it is identifiable in a
fraction of a second before anyone reads the row. The lens supplies the "search" read; the
single amber star adds the product's "answer, not just links" edge; the rounded handle keeps
it friendly beside the installed set. It is the only direction with no second idea to decode
in the first 200 ms.

If distinctiveness matters more than instant recognition, choose **Prism** — it is the more
proprietary gesture and my second pick. **Atlas** is the safest descriptive fallback.

## Verification

- Parsed and decoded all five in Chromium; each reports 36 × 36 natural size and renders
  from a single self-contained SVG.
- Corner alpha is 0 on every mark (transparent backgrounds, no tile).
- Checked in both a dark and a light tile at 106 px enlarged, 31 px in a 46 px row tile, and
  bare at 23 px.
- File sizes are roughly 0.7–0.8 KiB each; no scripts, styles, images, animation, filters,
  or external references.
- **Not yet verified in the live Plugins page.** Nothing was installed, and no package or
  profile files were changed. That check follows after one direction is chosen and wired in.

## If one is chosen

1. Copy it to `packages/dsh-tavily/icon.svg` (keep the exact filename out of the variant name).
2. Add `"icon": "./icon.svg"` to `packages/dsh-tavily/package.json` and add `"icon.svg"` to
   its `files` array. (A `./icon` export is the other supported form.)
3. Run the package gates (`pnpm test`, `pnpm build`), rebuild/release per `docs/agents/release.md`,
   then confirm the actual icon in the Plugins page in the installed profile.
