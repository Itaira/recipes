# Recipes: project overview

## Redesign in progress (building-client-websites)
| Phase | Output | Status |
|---|---|---|
| 1 Discovery | [brief.md](brief.md) | done |
| 2 Market research | [research/inspiration.md](research/inspiration.md) | done |
| 3 Legal | [compliance.md](compliance.md) | done |
| 4 Directions | [a](directions/a.md) · [b](directions/b.md) · [c](directions/c.md) | done |
| 5 Architecture | [architecture.md](architecture.md) | done |
| 6 Variations | [variant-brief.md](variant-brief.md), `variants/{a,b,c}/` (git-ignored; previews in each `preview/`) | built 2026-12-12 |
| Pick (2026-12-13) | **A · Ceramic Table**, home grid laid out like B's tiles, "lighter, smoother, faster" with no scroll animation | done |
| 7 Full build | A moved into the main app ([variant-a.md](variant-a.md) for where things live) | done, not deployed |
| 8–9 | review checklist, fresh-eyes check, handoff | pending |

Restart a variation: `cd variants/<x> && npx next start -p 410<1|2|3>` (already built).

Photos (2026-12-13): all 4 recipes have AI photos made by the user in Gemini from the prompts in direction A's
art direction (sand linen, cobalt-and-white ceramics), saved as `public/images/<slug>.jpg` at 1600px. The borrowed
photos (hashulchan, the reel frame) are gone. New recipes: same style, see recipe-format.md step 4.

Mom's recipes (2026-12-13): 29 recipes from links mom sent, all tagged **"אמא"**. The tag has its own one-tap
toggle button beside the filter button (pomegranate when on) and is left out of the filter panel; the filter
button's badge and the panel's "ניקוי הסינון" ignore it. Steps rewritten in our own words, credit link in `source`, timers only from the source's own times.
Photos for all 29 generated in Gemini (driven through the user's Chrome) from [photo-prompts.md](photo-prompts.md);
two were regenerated to match the recipe (carrot cake without frosting, siniyeh without tomatoes). Off-centre
ones have `PLATE_FOCUS` entries. Originals are kept in `~/Downloads/gemini-used/`. Five links couldn't be read and were skipped:
- Shufersal magazine "לביבות פירה ובשר רכות ומטריפות" (magazine closed; redirects to the shop)
- imaot.co.il/Book/Page/113344 and /117630 (site not loading)
- foodisgood.co.il "quick-olive-muffins" (site not loading)
- mamarecipes.co.il "מוס גבינה ולוטוס משגע לשבועות" (404)
The 10dakot spinach pashtida link appeared twice (identical page), added once.

Zoom (2026-12-13): all zoom is off at the user's request: viewport `maximum-scale=1, user-scalable=no` in
`app/layout.tsx`; `touch-action: pan-x pan-y` (no pinch, no double-tap); and `components/NoZoom.tsx`, which cancels
Safari's gesture events and two-finger touchmoves because iOS ignores `user-scalable=no`; and `overflow-x: clip` on html/body so nothing
can widen the page. Reason: on Chrome for iPhone, tapping the "אמא" toggle left the page zoomed out. Trade-off: nobody can pinch-zoom the
site (an accessibility cost the user chose).

Icon (2026-12-13): `app/icon.svg` is a cream ceramic plate seen from above (cobalt rim of 12 almond leaves + dots,
sand well, 8-petal cobalt flower). `app/apple-icon.png` (180px, plate on sand) for the iPhone home screen, rendered
from the SVG with headless Chrome. The logo itself is unchanged.


A personal recipe organizer hosted on Vercel. The user sends recipes to Claude; Claude adds
them as files and redeploys. There is no database, login, or in-app editing.

## Design decisions (2026-12-13)
- **Direction A** (sand, cobalt, pomegranate; Noto Serif Hebrew + IBM Plex Sans Hebrew; lowercase Fraunces
  "recıpes" logo whose i-dot is the timer mark). Recipe page and home hero keep the ceramic plate.
- **Home grid = B's layout in A's style**: rows alternate wide (7/12) + narrow (5/12); a lone last tile spans the
  row; photos lead the order. The plate's progress ring shrinks to a small rim badge on each tile.
- **Light and fast, by the user's request**: no GSAP, no Lenis, no scroll-driven animation, no 3D. Motion is only
  tap feedback (≤ 400ms CSS), the timer rings, the cooking-view step slide (200ms) and the native View Transition
  from tile to recipe plate (320ms). JS chunks 684 KB vs 812 KB in variant A.
- **Compact view on phones** (2026-12-13): a "כרטיסים / רשימה" toggle above the grid (below md only). The list
  shows 88px rows: plate-rimmed round thumbnail, title, time, timers, progress. Choice kept in localStorage
  (`recipes:view`) via `useSyncExternalStore`; desktop always shows the tiles.
- **Filter button beside the search bar** (2026-12-13) replaces the tag-chip row: opens a panel with every
  ingredient (from each recipe's `ingredientIndex`, with counts and a search field) plus the tags as "סוג".
  Filters combine with AND. When closed, active filters show as removable chips; the button shows their count.

## State before the redesign (2026-12-12)

- Deployed to production with 4 recipes (all Hebrew).
- Whole site is Hebrew, right-to-left (`<html lang="he" dir="rtl">`), fonts Heebo (body) and
  Frank Ruhl Libre (headings).
- Every card and recipe page shows the dish photo (`public/images/`), with a placeholder if missing.
- Home page: search box (title, description, tags, ingredients) + tag filter chips + recipe cards.
- Recipe page: times/servings, ingredients with tick-off checkboxes, numbered method, notes,
  source link, print button (print stylesheet hides navigation).
- Light/dark theme follows the system setting.

## Architecture

- **Next.js 16 (App Router), TypeScript, Tailwind v4**, Cache Components enabled (scaffold default).
- `recipes/*.json`: one file per recipe; file name = slug. Format: [recipe-format.md](recipe-format.md).
- `lib/recipes.ts`: reads and validates every recipe with synchronous `fs` at module load,
  so all pages are prerendered at build time. Invalid files fail the build with a message
  naming the file.
- `app/page.tsx` → `components/RecipeBrowser.tsx` (client): filtering happens in the browser.
- `app/recipes/[slug]/page.tsx`: `generateStaticParams` prerenders every recipe. Unknown slugs
  render the not-found page (HTTP 200 with `noindex`, which is how streaming responses behave
  under Cache Components).
- `components/IngredientList.tsx`, `components/PrintButton.tsx`: small client islands.
- Steps are `{ text, minutes? }` after loading; `minutes` gives a step a timer (from the source's own times only).
- Motion/3D deps installed for the redesign: gsap + @gsap/react, lenis, three, @react-three/fiber, drei, rapier.
- Photos: `public/images/<slug>.jpg`, rendered with `next/image` (Vercel resizes them). The
  recipe page also uses the photo as its Open Graph image, so shared links show a preview
  (`metadataBase` in `app/layout.tsx` is the production URL).
- Use logical Tailwind classes (`ps-`, `pe-`, `ms-`, `me-`) rather than left/right ones, because the layout is RTL.

## Key decisions

- **Files, not a database**: recipes arrive through Claude, so git is the store and history.
  Revisit if in-app editing or uploads from a phone are wanted (would need a Marketplace DB).
- **No quantity scaling**: free-text ingredients keep the user's wording exactly; parsing
  units reliably is out of scope for now.
- **Stay personal and data-free** (no forms, analytics, embeds, cookies) so no privacy policy,
  cookie banner or formal accessibility statement is needed; build WCAG 2.2 AA anyway.
  Details and build list: [compliance.md](compliance.md) (not legal advice).

## Deploying

`vercel deploy --prod` from the repo root. Project `recipes` (Vercel scope itairas-projects), linked via `.vercel/` (git-ignored).
Production URL: https://recipes-azure-seven.vercel.app (public).

## GitHub (2026-12-17)

Uploaded to GitHub as `Itaira/recipes`. `README.md` is the portfolio page; screenshots in `.github/readme/` are from the live site.
