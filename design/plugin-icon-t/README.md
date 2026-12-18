# dsh-tavily — T-series plugin icon studies

Five Tavily-native revisions of the first icon round. All five now carry the **T** as the
main subject, not as a small badge. The earlier non-letter studies remain in
[`../plugin-icon/`](../plugin-icon/README.md) for comparison.

**Chosen: 02 T-Route.** It is now shipped as
[`packages/dsh-tavily/icon.svg`](../../packages/dsh-tavily/icon.svg) and wired through the
package manifest and `files` list.

**Preview:** [dark](overview-dark.png) · [light](overview-light.png) · [source sheet](preview.html)

The board shows each mark enlarged, at the actual 46 px row tile, and bare at 23 px.

## Why the T, not a modified logo

The feedback was to bring in Tavily: either mutate the logo or build from `T` / `t`.
I took the letter route for all five. Tavily's [brand guidelines](https://www.tavily.com/brand)
reserve its mark and say not to modify, recolor, or rebuild it without permission. So these
are original T marks, not altered official assets.

**T-Route** is the closest to a logo mutation: it turns the three-way directional gesture
of Tavily's mark into an original T made of three arrows. It echoes the brand rather than
tracing or pasting the supplied SVG.

## DSH's icon contract

From the installed `dsh-doc` skill (`references/host-plugin.md`, `references/artwork.md`):

- Expose the icon through a package-root `icon` field or a `./icon` export; the Plugins page
  reads it without activating the plugin. Paths must stay inside the package.
- SVG, PNG, JPEG, or WebP; **256 KiB maximum**.
- SVG: **`width="36" height="36" viewBox="0 0 36 36"`**, transparent background, no baked
  tile, one dominant subject, restrained colour, flat fill or a short gradient. No glow,
  shadows, gloss, or emoji; no scripts, styles, animation, images, or `foreignObject`.
- Alternatives stay **outside** the bundle directory. Ship exactly one after choosing.

Every file here meets that contract. Preview tiles belong to the mock DSH context, not to
the SVGs.

## How the five work

They share a system: a pine → mint gradient (`#0C7D6A` → `#1BA389`) and one warm amber
discovery accent (`#C6812E`); 2.8–4.0 unit strokes, rounded caps and joins, 21–28 unit ink
extents. The gradient stops clear 3:1 against both the light and dark preview tiles; the
amber clears 3:1 on both as well. Space is left for DSH's own tile — no background, no
lettering `<text>`, no filters.

The T is involved in the idea each time:

| # | Direction | How the T carries the function | File |
|---|---|---|---|
| 01 | **T-Lens** ★ | The search lens frames an amber T. Tavily and search in one silhouette. | [01-t-lens.svg](01-t-lens.svg) |
| 02 | **T-Route** | Three arrows leave one amber hub; the T is the route out to the web. | [02-t-route.svg](02-t-route.svg) |
| 03 | **T-Atlas** | A T sits inside a wireframe globe ring: the letter and the world-wide web. | [03-t-atlas.svg](03-t-atlas.svg) |
| 04 | **T-Stack** | Three offset Ts read as retrieved pages gathering into one mark. | [04-t-stack.svg](04-t-stack.svg) |
| 05 | **T-Flare** | A guiding star sits in the T's crossbar: the point of the answer. | [05-t-flare.svg](05-t-flare.svg) |

### Original recommendation — 01 T-Lens

It keeps the strongest silhouette from the first round and makes the brand commitment
unmistakable: a magnifier is the fastest read for "search", and the amber T inside it is
the Tavily-specific note. It stays legible at 23 px bare, and its hollow lens really is
transparent — the tile shows through.

If you want the icon to lean harder into Tavily's identity, pick **02 T-Route**. It is the
most ownable direction and the closest in spirit to the three-way arrow mark; a little
busier at 23 px, but still clearly a T. **T-Atlas** is the most literal "search the whole
web" option after the lens.

## Verification

- All five parse and decode in Chromium at 36 × 36 (natural size), with `width` / `height`
  and viewBox all 36. Corner alpha is 0; no tile or backdrop is included.
- No scripts, styles, images, animation, filters, or external references.
- Each is roughly 0.7–1.0 KiB, far below 256 KiB.
- Checked in dark and light tile contexts at 106 px enlarged, 31 px in a 46 px row tile, and
  bare at 23 px.
- The chosen T-Route is wired into the package (see below), but it is **not installed** and
  no live profile was changed. **The live Plugins page is still unverified.**
- Package gates after wiring: `pnpm test` **112/112**; `pnpm build` leaves `lib/client.js`
  unchanged; `node --check` passes; `npm pack --dry-run` lists `icon.svg` among 11 files.

## Integration (done for T-Route)

1. `packages/dsh-tavily/icon.svg` is the chosen T-Route artwork, byte-identical to
   [`02-t-route.svg`](02-t-route.svg).
2. `packages/dsh-tavily/package.json` declares `"icon": "./icon.svg"`, exports `./icon`, and
   includes `icon.svg` in `files`.
3. `packages/dsh-tavily/test/icon.test.js` guards the icon contract, export, and pack list.

The next release step is a version bump (not done here). After releasing and installing,
confirm the real icon in the Plugins page under both themes.
