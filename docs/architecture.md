# Architecture & content (shared by all variations)

Back to [main.md](main.md) · inputs: [brief](brief.md), [research](research/inspiration.md),
[compliance](compliance.md). Phase 5, 2026-12-12. Tokens and components are per direction
([a](directions/a.md), [b](directions/b.md), [c](directions/c.md)).

## Sitemap
| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Find a recipe fast; feel the brand |
| `/recipes/[slug]` | Recipe | Read, then cook with timers; share |
| `/recipes/[slug]?cook=1` | Cooking view (same page, state) | One step at a time, big type, timers, screen awake |
| `not-found` | 404 | Way back to search |
No other pages (personal site; compliance says no legal pages are required, see below).

## Journey
1. Open the site (often from the home-screen bookmark) → hero → **search** or scroll the grid → tap a card.
2. Recipe page: scan photo, times and ingredients → tap **"מתחילים לבשל"** → cooking view (or cook straight
   from the page) → start a step's timer → timers keep running while you move between steps → done.
3. Share: tap **"שיתוף"** → native share sheet (phone) or "הקישור הועתק" toast (desktop). The friend opens a
   page whose WhatsApp preview shows the dish photo and title.

## Home (`/`): sections
1. **Header**: logo "Recipes" (links home). No nav needed beyond it.
2. **Hero** (per direction): headline + the direction's signature visual.
   - Headline: **"המתכונים שלי"** · sub: **"מסודרים, מוסברים ומוכנים לבישול: עם טיימר לכל שלב."**
3. **Search + filters**: input placeholder **"מה מבשלים היום? חיפוש מתכון או מצרך…"**, tag chips
   (from data, with counts), "ניקוי" when filters are active. Empty result: **"לא מצאנו מתכון כזה. אולי מצרך אחר?"**
4. **Recipe grid**: card = photo, title, one-line description, meta (total time · servings · number of
   steps with timers, e.g. "5 טיימרים"). Layout per direction (plates / dark tiles / bento).
5. **Footer**: **"אתר אישי · התמונות נוצרו בבינה מלאכותית"** (compliance) + small logo mark.

## Recipe (`/recipes/[slug]`): sections
1. **Hero** (layout per direction): tags, title, description, meta row (prep · cook · total · servings),
   buttons **"מתחילים לבשל"** (primary) and **"שיתוף"** (secondary).
2. **Ingredients**: grouped (group titles), tap-to-tick round targets (≥ 44px), count "3/12 סומנו".
   Desktop: sticky column beside the steps. Mobile: above the steps, collapsible after cooking starts.
3. **Method**: grouped by stage (group titles = "explained well"); each step numbered continuously.
   A step with a duration shows a **timer chip** ("⏱ 15 דק׳ · התחלה"). Timers: start / pause / reset,
   several at once, ring progress, `tabular-nums` countdown, done = sound + vibration + visual flash +
   `aria-live="assertive"` text "הטיימר של שלב 2 הסתיים". A floating **timers dock** (bottom) lists running
   timers while you scroll, so they're never lost.
4. **Notes** (if any): "טיפים והערות".
5. **Source & credit**: "מקור: …" link + "צילום: AI" note (compliance §8–9).
6. **Cooking view** (`?cook=1`, also opened by the primary button): full-screen, one step per screen,
   huge text, prev/next (also swipe and ←/→ keys), the step's timer front and centre, ingredients drawer,
   **screen kept awake** (Wake Lock, released on exit), exit "סיום". Progress "שלב 3 מתוך 7".

## UI copy (Hebrew, client voice: short, warm, imperative)
| Key | Text |
|---|---|
| start cooking | מתחילים לבשל |
| share | שיתוף |
| link copied | הקישור הועתק |
| ingredients | מצרכים |
| method | אופן ההכנה |
| ticked | {n}/{total} סומנו |
| timer start/pause/resume/reset | התחלה / השהיה / המשך / איפוס |
| timer done | הטיימר הסתיים! |
| step x of y | שלב {x} מתוך {y} |
| next / previous / finish | הבא / הקודם / סיום |
| screen awake | המסך יישאר דלוק בזמן הבישול |
| prep / cook / total / servings | הכנה / בישול / סה״כ / מנות |
| back to all | כל המתכונים |
| 404 | המתכון הזה לא נמצא · חזרה לכל המתכונים |

## Content model (`recipes/<slug>.json`)
Existing fields stay ([recipe-format.md](recipe-format.md)). **New: timers per step.** A step item is either a
string or an object:
```json
{ "text": "מקרמלים לאט: …", "minutes": 45 }
```
`minutes` (number, may be fractional, e.g. 7.5) → the step gets a timer. `lib/recipes.ts` normalizes every step
to `{ text, minutes? }`. Steps without a duration have no timer. Durations come only from the source's own
text (no invented times).

Derived: `timerCount`, `totalTimerMinutes`; `servings` stays free text.

## Behaviour & state
- Timer state in React state + `localStorage` (`timers:<slug>`), so a reload or accidental navigation doesn't
  lose a running timer (stores end timestamp, not ticks).
- Ingredient ticks in `localStorage` per recipe, with a "ניקוי סימונים" link.
- Notification permission asked **only when the first timer starts**, and only if the tab may be hidden;
  works fully if denied (compliance §5).
- Wake Lock only in the cooking view, on user action; re-acquired on `visibilitychange`.
- Share: `navigator.share({ title, text, url })`, fallback `navigator.clipboard.writeText` + toast.

## Integrations
None external. Browser APIs: Web Share, Clipboard, Screen Wake Lock, Notifications, Vibration, Web Audio
(a short generated chime, no audio file needed). Hosting: Vercel (no analytics, no log drains: compliance §6).

## Compliance features (from [compliance.md](compliance.md))
- Footer line: personal site + AI-made images. Credit/link line on every recipe.
- Build to WCAG 2.2 AA; `prefers-reduced-motion` turns off Lenis, GSAP scroll effects and 3D (static poster).
- Timer alerts visual + `aria-live`, not sound-only.
- `robots: noindex` via Next metadata (keeps WhatsApp previews working).
- No cookies, no consent banner, no forms, no privacy policy page needed.

## Images
Every recipe: one hero photo, AI-generated in the chosen direction's art direction (see the direction's
Imagery lever), 1536×1024, saved `public/images/<slug>.jpg`. Until generated, variations use the existing local
photos where present and an art-directed placeholder (direction colours + caption, e.g.
"מינסטרונה · קערה רחבה, אור צד חם") elsewhere.
