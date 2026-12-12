# Brief: "Recipes" redesign

Back to [main.md](main.md). Phase 1 output (building-client-websites), 2026-12-12.

## The client (the user, for themselves)

A personal recipe collection. The user sends recipes to Claude, who adds them. Used by the user
alone; occasionally a recipe is shared with a friend.

### Client voice (verbatim)

- How it should be: **"organized, comfortable to cook with, explained well and professional."**
- Who uses it: **"only i, sometimes i will share to a friend so add a share link"**
- Feeling words: **"modern, proffesional, homey and warm."**
- Must have: **"organized and well explained recipes with timers on each step. and designed well for each dish with a photo."**
- Brand: **"keep the name in english call it "Recipes" and come up with a fitting modern logo and color pallete"**

### Not answered → assumptions (confirm if wrong)

- Liked/disliked sites: none given. Research picks references (ASSUMPTION).
- Pages: home (browse/search) + recipe page; no about page (ASSUMPTION).
- Main action: find a recipe fast, then **cook from it** on a phone or laptop in the kitchen.
  Secondary: share one recipe with a friend (ASSUMPTION drawn from the answers).
- Domain: stays on `recipes-azure-seven.vercel.app` (ASSUMPTION).
- Deadline: none given.

## Setup choices (Rounds B–C)

| Choice | Answer |
|---|---|
| Motion & depth | **"between expressive and immersive - more immersive"**: level 3.5–4. Variations at 3, 3.5 and 4 |
| Hero layout (recipe page top) | **Vary across the 3 variations**; research decides |
| Market & languages | **Israel · Hebrew UI (RTL) + English "Recipes" logo**. No EU/US rules |
| Stack | **Keep Next.js 16 + GSAP/ScrollTrigger + Lenis + React Three Fiber (drei)** on Vercel. Recipe JSON files stay |

## Requirements distilled

1. **Comfortable to cook with**: large readable type, ingredients reachable while reading steps,
   screen stays awake while cooking (Wake Lock), tap targets large enough for messy hands.
2. **Timers on each step**: every step with a duration gets a start/pause/reset timer; several
   can run at once; an alert (sound + vibration) when one ends; still running if you scroll away.
   Needs a `timer` field per step in the data (derived from the times already written in the steps).
3. **Explained well**: steps grouped by stage with clear titles; ingredient amounts easy to scan.
4. **Photo for each dish**, designed well: every recipe has a consistent, high-quality photo.
   AI-generated in a single shared style (generation blocked on a permission step, see main.md).
5. **Share link**: native share sheet (Web Share API) on phones, copy-link fallback on desktop;
   Open Graph image + title so WhatsApp shows a rich preview.
6. **Brand**: name "Recipes" in English, a new modern logo mark and colour palette; Hebrew UI.
7. **Motion**: immersive but must not get in the way of cooking. Cooking content and timers work
   before any intro finishes; reduced-motion turns the show off.

## Environment check

- Node v22.6.0 (Tailwind 4 asks for ≥ 22.12, but the current build works; upgrade if a tool complains).
- npm registry reachable (gsap 3.15.1 resolves).
- Real Chrome with GPU via claude-in-chrome for WebGL screenshots.
- Existing app: Next.js 16.5, React 19.3, Tailwind 4, Cache Components on.
