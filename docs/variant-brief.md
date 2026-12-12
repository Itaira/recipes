# Variation build instructions (Phase 6), shared by A, B, C

You build ONE design variation of the "Recipes" site (a personal Hebrew recipe collection). Three agents
build A, B and C in parallel; **stay inside your own folder**. Project root: `/Users/itai/claude-projects/recipes/`.

## Read first (paths relative to the project root)
1. `docs/brief.md`: client voice, feeling words, setup choices
2. `docs/research/inspiration.md`: reference sites + motion inventory
3. `docs/compliance.md`: legal notes (what's needed now is below)
4. `docs/architecture.md`: routes, sections, **Hebrew UI copy (use it)**, content model, timer/share behaviour
5. `docs/directions/<x>.md`: YOUR direction. Follow it exactly: hero layout, type, palette tokens, logo, motion plan, signature moment.
6. `/Users/itai/.claude/skills/building-client-websites/references/motion-and-3d.md`: motion rules
7. `/Users/itai/.claude/skills/building-client-websites/references/anti-generic.md`: avoid the tells

## Setup
- Your folder `variants/<x>/` is already a full copy of the current app (with `node_modules`). Work only there.
  Don't touch the project root app, other variants, or git.
- Next.js 16.5 + React 19.3 + Tailwind 4, **Cache Components on**: read `variants/<x>/AGENTS.md` and the relevant
  guides in `node_modules/next/dist/docs/` before writing code. APIs differ from older versions (`params` is a
  Promise, `PageProps<'/route'>` helper, synchronous `fs` reads prerender fine).
- Installed: gsap 3.15 + @gsap/react (all plugins incl. SplitText free), lenis, three 0.187, @react-three/fiber 9,
  @react-three/drei 10, @react-three/rapier 2. You may `npm install` more if truly needed.
- Data: `lib/recipes.ts` loads `recipes/*.json` (4 Hebrew recipes). Steps are `{ text, minutes? }` (see
  `architecture.md` → Content model). You may extend `lib/recipes.ts` but keep the JSON format.
- Existing pages/components are a plain starting point. Replace their design completely with your direction.

## Scope
Build at full fidelity, Hebrew RTL (`<html lang="he" dir="rtl">`), CSS logical properties:
1. **Home** `/`: every section from architecture.md → Home, with your direction's hero and signature moment, working
   search + tag filters, the recipe grid in your direction's layout.
2. **Recipe page** `/recipes/[slug]` (all 4 recipes render; polish it on `french-onion-soup`, which has 7 timed steps):
   your direction's hero layout, ingredients with persistent ticks, grouped method, **working step timers** (start/pause/
   resume/reset, several at once, ring + `tabular-nums` countdown, floating timers dock, done = Web Audio chime +
   vibration + visual flash + `aria-live` text, state in localStorage by end-timestamp), **share button** (Web Share API,
   clipboard fallback + toast), notes, source/credit line.
3. **Cooking view** (`?cook=1` or a client-side state opened by "מתחילים לבשל"): one step per screen, large type,
   prev/next + swipe + arrow keys, step timer front and centre, ingredients drawer, Screen Wake Lock while open.
4. **Logo**: build the direction's logo as an inline SVG component (wordmark "Recipes" + the "i"-dot timer mark) and
   an `app/icon.svg` favicon of the mark.
5. The complete motion plan of your direction, incl. 3D where specified (procedural geometry is fine: lathe/spheres/
   torus etc. styled to read as the ingredients; keep it pretty: physical materials, environment light, soft shadows).
- Photos: use `public/images/*.jpg` where a recipe has one. Recipes without an image (minestrone, wings) get an
  art-directed placeholder in your palette with a caption (e.g. "מינסטרונה · קערה רחבה, אור צד חם"). Never present a
  placeholder as a final photo. Don't download photos from the web.
- Hebrew copy: no slash gender forms; use the architecture copy.
- No invented ratings, reviews, stats or times. Timers only where a step has `minutes`.

## Compliance in variations
Footer line "אתר אישי · התמונות נוצרו בבינה מלאכותית"; source/credit line on the recipe page; `robots: { index: false }`
in metadata; WCAG 2.2 AA (semantic HTML, keyboard, visible focus, labels, ≥ 44px tap targets, contrast per your
palette table); `prefers-reduced-motion` → no Lenis, no scroll effects, static poster instead of 3D; 3D canvas has
`aria-hidden` + the content exists in HTML; timer alerts not sound-only. No cookie banner or legal pages.

## Performance rules
Headline + poster image are the LCP; the 3D canvas loads after (dynamic import, `ssr: false`), DPR capped at 2,
lighter scene under 768px or `hardwareConcurrency < 4`. No layout shift (overlay the dock/toasts). Animate transform/opacity only.

## Verify before reporting
Tools (already installed, reuse, don't reinstall): `/private/tmp/claude-501/s/866604169366/scratchpad/research-tools/`
has `puppeteer-core`, `axe-core` and `shot.mjs`
(`node shot.mjs <url> <out.png> [w] [h] [reducedMotion 0|1] [waitMs] [scrollY]`, prints console errors + horizontal-scroll flag;
uses system Chrome with GPU). Write your own small puppeteer scripts there under a name with your letter (e.g. `strip-a.mjs`).
1. `npm run build` and `npm run lint` pass; then `npx next start -p <port>` (A 4101, B 4102, C 4103), run in the background.
2. Save to `variants/<x>/preview/`: home at 1440×900 and 390×844; recipe page (french-onion-soup) at 1440 and 390; cooking
   view at 390 with a timer running; **home scroll frame strip** (8–10 frames across the scroll, ~800ms wait each);
   frames of the signature moment in action; one reduced-motion screenshot.
3. Console clean; no horizontal scroll at 390; axe-core on home + recipe page (report violation counts).
4. Look at your own screenshots and fix what looks broken or generic before reporting. Leave the server running.

## Report (under 300 words)
URL + port; what's built; the signature moment and how it works; preview file paths; axe results; known gaps; anything
cut from the motion plan and why.
