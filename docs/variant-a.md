# Variant A · Ceramic Table: build notes

Back to [main.md](main.md) · direction: [directions/a.md](directions/a.md) · shared: [architecture.md](architecture.md).
Built 2026-12-12. Run: `npm run build && npx next start -p 4101`.

## What lives where
| Piece | File |
|---|---|
| Tokens, plate/rim CSS, ceramic rule, reduced-motion switch | `app/globals.css` |
| Logo (Fraunces "recıpes" + ring-and-quarter mark), geometry constants | `components/Logo.tsx`, `app/icon.svg` |
| Ceramic plate (hand-painted rim SVG, photo well, glaze, progress ring, View Transition name) | `components/Plate.tsx` |
| Home hero (giant wordmark, plate = dot of the "i", spin-in + scroll turn) | `components/HomeHero.tsx` |
| Search, tag filters, B-style tile grid with rim-progress badges | `components/RecipeBrowser.tsx` |
| Recipe page (hero, 5/7 split, method, notes, credit, dock, share, alerts) | `components/recipe/RecipeView.tsx` |
| Timers (ring, controls), dock, cooking view, ingredients | `components/recipe/*.tsx` |
| Device-only state (ticks, done steps, timers by end timestamp) + clock | `lib/kitchen.ts` |
| Chime (Web Audio), vibration, notification | `lib/alerts.ts` |
| (Removed 2026-12-13: GSAP, SplitText, Lenis. Motion is CSS only, see main.md → Design decisions) | |
| Formatting, placeholder captions, per-photo plate crop | `lib/format.ts` |

## Key decisions
- **Signature:** the plate rim is the recipe's progress ring (pomegranate arc = steps done / total). Steps are
  marked done by hand ("סיימתי") or automatically when their timer ends. The home cards show the same arc.
- No WebGL: the direction specifies none; the plate is SVG + CSS so the photo stays the LCP.
- Ingredients column uses CSS `position: sticky` instead of a ScrollTrigger pin (no pin-spacer jumps when the
  dock or timers change height); the cobalt progress line beside it is a scrubbed ScrollTrigger.
- `html.js` (set inline in `<head>` only when motion is allowed) hides reveal text until SplitText runs; a CSS
  fallback shows it after 2.5s if JS fails. The plate spin-in plays on the first load only; later client
  navigations arrive by the card → hero View Transition morph instead.
- Spaghetti photo has burned-in text, so `PLATE_FOCUS` zooms the plate crop to its lower half.
- localStorage keys: `recipes:ticks:<slug>`, `recipes:steps:<slug>`, `recipes:timers:<slug>` (compliance).

## Known gaps
- `french-onion-soup.jpg` is credited to hashulchan.co.il and the spaghetti image is a frame from the reel:
  both conflict with the compliance rule "AI-generated images only" and the footer line; replace with AI photos.
- View Transition morph can't be captured by headless screenshots (pseudo-elements aren't painted there).
