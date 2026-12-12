# Market research: 10 reference sites

Back to [main.md](../main.md) · Input: [brief.md](../brief.md). Phase 2, 2026-12-12.

**Method:** real Chrome via claude-in-chrome (GPU on), homepage screenshot for each site, scroll
captures on the motion sites, stack detection in the page console (`window.gsap`, `__THREE__`,
canvas count, computed fonts). Inner recipe page studied on Mob. NYT Cooking recipe pages are
paywalled and Kitchen Stories put up a pay-or-accept consent wall, so their recipe-page notes
come from known product behaviour, not from this session. carinegoren.com failed to load.
Inspiration, not imitation: principles only.

## The 10

| # | Site | Role |
|---|---|---|
| 1 | https://cooking.nytimes.com | Global leader |
| 2 | https://www.bonappetit.com | Global leader |
| 3 | https://ottolenghi.co.uk | Global leader (Israeli-rooted cuisine) |
| 4 | https://www.mob.co.uk | Design-forward challenger |
| 5 | https://www.hashulchan.co.il | Local leader (Israel) |
| 6 | https://www.10dakot.co.il | Local leader (Israel) |
| 7 | https://www.kitchenstories.com | Local-market substitute for carinegoren.com: step-by-step leader (partial) |
| 8 | https://www.igloo.inc | Motion/3D reference |
| 9 | https://lusion.co | Motion/3D reference |
| 10 | https://fromourplace.com | Adjacent wildcard: warm modern cookware brand |
| + | https://www.graza.co | Extra: playful food brand typography |

### NYT Cooking: cooking.nytimes.com
Feeling: trustworthy, editorial, dense. Type: NYT Karnak (serif display) + Franklin (sans UI).
Colour: white, black text, one red (brand bar, subscribe). Imagery: big overhead dish photos,
dark pans on dark surfaces. Layout: 2-column home (hero recipe + article rail). Hero: big photo with
the title under it. Recipe page: ingredients column + numbered steps, **Cook Mode toggle keeps the
screen awake**, serving scaler, save. Motion: level 1, none detected (Next.js app). Signature:
the one huge "Recipe of the Day" photo. Steal: Cook Mode (wake lock) and the serif/sans pairing
for authority. Avoid: subscription banners and the rail clutter.

### Bon Appétit: bonappetit.com
Feeling: confident, magazine-like, crisp. Type: Owners Narrow (condensed display), Work Sans,
Inter. Colour: black masthead, white, a red rating star. Imagery: bright overhead studio photos on
marble. Hero: **split: photo left, centered title block right** with time + rating. Motion: level 1.
Signature: a big condensed title next to one clean photo. Steal: a meta line kept to time and
rating only. Avoid: promo strips stacked above the content.

### Ottolenghi: ottolenghi.co.uk
Feeling: festive, generous, colourful. Type: Riforma (one grotesk throughout), a thin spaced
wordmark. Colour: white chrome, very saturated photos (green, red). Imagery: abundant styled
tablescapes. Hero: full-bleed slideshow with a big headline on the photo. Motion: level 1–2
(carousel). Signature: abundance, food filling the frame. Steal: let colour come from the food,
keep the UI quiet. Avoid: auto-rotating carousel.

### Mob: mob.co.uk (deep dive)
Feeling: young, modern, friendly. Type: Right Grotesk Wide/Spatial (display), General Sans. Colour:
off-white, black, acid lime accent. Imagery: overhead plates, recipe videos. Recipe page: split,
**title left with a bullet meta line, photo/video right in a rounded card**; under it a sticky-feeling
ingredients panel with an **Ingredients/Nutrition tab, serving +/- stepper, and round tick-off
buttons per ingredient**. Motion: level 2 (soft transitions), no GSAP. Signature: a wide grotesk with
rounded cards. Steal: the serving stepper and big round tick targets (good for messy hands).
Avoid: paywall card in the middle of the recipe.

### HaShulchan: hashulchan.co.il
Feeling: classic Israeli food magazine. Type: Abraham + Barlev (Hebrew display and body). Colour:
black header, white, yellow search CTA. Imagery: rustic props (floral plates, wood). Hero: one
wide photo. Motion: level 1. Signature: warm, rustic food styling. Steal: good Hebrew display type
sets the tone. Avoid: ad-blocker nag, dense menus, ad slots: the common Israeli-site problem.

### 10 Dakot: 10dakot.co.il
Feeling: homey, busy. Type: Discovery (Hebrew handwritten-style logo) + Poppins. Colour: white,
raspberry-pink brand. Imagery: hand-drawn props over a desk photo. Hero: search box over a
photo. Motion: level 1; cookie modal blocks the page on entry. Steal: **search first**, because
people come for one dish. Avoid: modals on arrival, a pastel-and-script "cute" look that reads dated.

### Kitchen Stories: kitchenstories.com (partial)
Type: Plus Jakarta Sans. Known for step-by-step recipes: one photo per step, step timers in its
app, a "cook mode" that shows one step at a time. Homepage blocked by a pay-or-accept consent
wall. Steal: one step at a time with a timer, as an optional cooking view. Avoid: consent walls.

### Igloo Inc.: igloo.inc (motion deep dive)
Feeling: cinematic, cold, crafted. Type: monospace UI labels + a chunky custom wordmark. Colour:
monochrome snow-grey. Hero: **full-bleed real-time 3D scene** (Three.js r165, WebGL). Motion:
level 4. **Scrolling assembles the igloo block by block**, the camera dollies in, and
chromatic-aberration/blur shaders pulse during scroll. Loader of ~10 s before anything shows.
Tempo: slow, cinematic. Signature: the object builds itself as you scroll. Steal: **a scroll-driven
"assembly" (ingredients coming together into the dish)**. Avoid: the long blank loader. Content
must show first.

### Lusion: lusion.co (motion deep dive)
Feeling: playful-premium, tactile. Type: Aeonik. Colour: lavender-white page, one rounded dark card,
electric-blue objects. Hero: **headline above a large rounded card holding a live 3D scene**
(Three.js r158, 3 canvases): glossy objects tumble with physics and **react to the cursor**; on
scroll the card stays as the page slides up. Motion: level 4, snappy springs. Signature: the 3D
"toy box" in a card. Steal: **3D contained in a rounded card** (content stays readable around it),
objects that respond to the pointer. Avoid: low-contrast small UI labels.

### Our Place: fromourplace.com (wildcard)
Feeling: warm, homey, design-led. Type: Plaid (soft serif display) + Calibre. Colour: **cream,
terracotta, muted olive/sage, warm brown**. Imagery: lifestyle kitchen photos, warm light. Hero:
full-bleed photo with left-aligned serif headline and terracotta buttons. Motion: level 1–2. Signature:
the warm earthy palette, which says "home" without being rustic. Steal: the palette logic (warm
neutrals + one terracotta + one green) and soft-serif headlines. Avoid: region pop-up on arrival.

### Graza: graza.co (extra)
Type: GT Alpina Typewriter + ITC Garamond Condensed + Apercu: a playful mix. Colour: olive green,
lime CTA. Hero: full-bleed lifestyle photo, big serif headline bottom-left. Steal: a characterful
serif can carry a brand. Avoid: too many typefaces.

## Synthesis

### 1. Category conventions (keep)
- One big appetizing dish photo at the top of every recipe; title + a short meta line (time, servings).
- Prominent **search** (7/10); browse by category/tag.
- Recipe page: **ingredients list + numbered steps**, ingredients in their own column on desktop.
- Tick-off ingredients (Mob, Kitchen Stories), serving scaler (NYT, Mob), save/share.
- Cook Mode / keep screen awake (NYT, Kitchen Stories).

### 2. Category clichés (avoid)
- White page + black/red masthead + promo strips (NYT, BA, Mob): magazine furniture.
- Ad slots, pop-ups, consent walls, ad-blocker nags, especially on Israeli sites.
- Pastel + script "cute kitchen" look (10dakot); hand-drawn herb doodles.
- Overhead bowl on marble as the only photo style.

### 3. Gap / opportunity
- **Nobody makes the cooking itself the experience.** Timers live in apps (Kitchen Stories) or
  nowhere. Per-step timers with a visible ring, several running at once, plus wake lock, would be
  the site's reason to exist ("comfortable to cook with").
- **No food site has real motion.** All 7 food sites are level 1–2. Immersive craft (level 3.5–4)
  is wide open in the category, and completely absent in Hebrew.
- A personal site has no ads, paywall or pop-ups, so it can be calmer and more premium than any
  of them.
- Hebrew food sites look dated; a modern, warm Hebrew typographic system is an open position.

### 4. Motion inventory (ranked for "more immersive" + "comfortable to cook with")
| # | Moment | Seen on | Tech | Fit |
|---|---|---|---|---|
| 1 | Object assembles itself as you scroll | igloo.inc | Three.js, scroll-driven timeline | High: ingredients float in and land in the dish (home hero) |
| 2 | 3D objects with physics that react to the pointer | lusion.co | Three.js/R3F + physics | High: floating 3D ingredients in the home hero, playful and homey |
| 3 | 3D scene contained in a rounded card | lusion.co | WebGL in a card, page scrolls around it | High: immersion that never covers the text |
| 4 | Pinned media while content scrolls | NYT/Mob split layout (static), Apple-style | GSAP ScrollTrigger pin | High: photo + ingredients pinned while the steps scroll, with a step progress rail |
| 5 | Card photo morphs into the recipe hero | (gap; nobody does it) | View Transitions API | High: smooth home → recipe transition |
| 6 | Split-text headline reveal | Graza-style serif headlines, lusion | GSAP SplitText | Medium |
| 7 | Smooth inertial scroll | igloo, lusion | Lenis | Medium (off in cooking view; it fights quick jumps) |
| 8 | Animated timer ring and step completion | (gap) | SVG + CSS/GSAP | Signature in every direction |

### 5. Three style directions
**A · Warm Editorial Kitchen** (draws on Our Place, Ottolenghi, Bon Appétit, HaShulchan)
Cream paper, terracotta + olive, soft Hebrew serif display, editorial asymmetric layout.
Hero: **text beside photo** (title block right, photo left, offset and overlapping).
Motion level 3: Lenis, split-text title reveal, gentle photo parallax, pinned ingredients
column, card→hero View Transition. Tempo calm (`power2.inOut`).

**B · Night Kitchen Cinematic** (draws on igloo.inc, NYT Cooking, Graza)
Deep warm charcoal like a kitchen at night, candle-amber accent, high-contrast serif.
Hero: **full-bleed photo** with depth, title in a card overlapping its bottom edge. Home:
a real-time 3D scene where ingredients drift in and **assemble on scroll** into a plate. Motion
level 4. Tempo slow, cinematic. Dark is made warm with amber light, not cold grey.

**C · Soft Modern Studio** (draws on Mob, lusion.co, Kitchen Stories)
Light warm-white, rounded cards, a modern geometric Hebrew sans, one fresh accent.
Hero: **centered over photo** inside a big rounded card that scales up to full width on scroll.
Home: **3D ingredients in a rounded card that react to the pointer** (physics). Steps shown as
large cards with a sticky progress rail. Motion level 3.5, snappy springs.

### 6. Name check
"Recipes" is a generic English word. It can't be owned as a trademark for recipe content, so
there's no conflict risk for a personal site. It also can't be protected, which doesn't matter
here. Hebrew readers will read it as English; no unfortunate meaning. The logo carries the
identity, so it needs a distinctive mark.
