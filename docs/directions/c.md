# Direction C · Fresh Studio

Back to [main.md](../main.md) · built on [brief](../brief.md) and [research](../research/inspiration.md).

**Style name:** Fresh Studio: bright, rounded, tactile, like a modern open kitchen at noon.
**Target feeling:** modern, friendly, effortless.
**Why:** "modern, proffesional, homey and warm" + "comfortable to cook with". Mob shows a modern recipe
site can be friendly; lusion shows 3D in a contained card stays playful without covering content;
Kitchen Stories shows big step cards make cooking easy. Colours come from the ingredients
themselves: za'atar, saffron, tomato.

**Hero layout (recipe page):** centered over photo, inside a big rounded card (32px radius) that
**grows from 88% width to full-bleed as you scroll**; title + meta centered over a soft bottom
gradient:
```
  ╭──────────────────────────────────────────╮
  │░░░░░░░░░░░░░░░ PHOTO ░░░░░░░░░░░░░░░░░░░░│
  │░░░░░░░░  מרק בצל צרפתי (bold sans) ░░░░░░│
  │░░░░░░░░  ⏱ 1:40  ·  🍽 4  ·  7 שלבים ░░░░│
  │░░░░░░░░   [שיתוף]   [מתחילים לבשל]  ░░░░░│
  ╰──────────────────────────────────────────╯
```
Home hero: a rounded card holding a 3D "ingredient toy box" (R3F + physics): glossy stylised
ingredients (tomato, onion, garlic, a pasta shell, a lemon) tumble and **get pushed by the pointer**;
on mobile they react to tilt/drag. Headline above it, search right below it.

**Motion level:** 3.5 · **Libraries:** React Three Fiber + drei + @react-three/rapier, GSAP + ScrollTrigger, Lenis.

**Motion plan**
1. *Toy box* (home load + pointer): ingredients drop into the card with physics (springy), the pointer pushes
   them. From lusion.co.
2. *Card grows* (recipe scroll 0–60vh): hero card scales to full-bleed and its radius goes 32→0 (scrubbed, `expo.out`
   feel via scrub smoothing). From lusion's card-held scene.
3. *Sticky step rail* (scroll): a vertical rail of step numbers pinned at the side; the current step's dot
   grows into a pill showing its timer. From Kitchen Stories' step focus.
4. *Springy ticks* (tap): ingredient tick = a round button that pops (scale 0.9→1.05→1, 220ms spring) and fills saffron.
5. *Timer ring* (tap): thick tomato ring, snappy; when done, the step card wiggles once and confetti-free
   checkmark draws.
6. *Grid stagger* (home scroll): cards rise in with 50ms stagger, 400ms.
**Reduced-motion fallback:** static rendered poster of the toy box; card full-size from the start; no stagger or
springs; ticks change colour instantly.
**Performance:** physics scene lazy-loaded after the headline; `frameloop="demand"` once objects sleep; static poster
on low-end devices.

**Concept line:** "A bright kitchen counter at noon: everything in reach, everything a little playful."

**Levers**
- Motion: snappy, 200–450ms, springs (`back.out(1.6)`, physics).
- Density: medium; big tap targets (min 48px); cards with clear chunks.
- Shape: rounded 20–32px, pills for chips and timers, circles for ticks.
- Color: light sage-white ground, za'atar green ink, saffron + tomato accents.
- Type: bold rounded-geometric display (heavy, tight), clean sans body.
- Rhythm: modular cards, varied sizes (bento for the home grid: featured recipe 2×2).
- Imagery: bright daylight, slightly top-down, colourful props.
- Voice: friendly, direct ("יאללה, מבשלים").

**Type pairing:** **Secular One** (display, Google) + **Rubik** 400/500/700 (body/UI, Google). Rubik is a common
Hebrew default; it's kept on purpose because its rounded terminals match the rounded system and Secular One
carries the character (justified per anti-generic rule 1). Logo Latin: **Unbounded** 600 (Google), "Recipes".

**Palette**
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--counter` | #F2F4EE | ground (sage-white) | — |
| `--white` | #FFFFFF | cards | — |
| `--zaatar` | #2F4A36 | text-strong, logo | 8.8:1 on counter |
| `--ink` | #1E2420 | body | 14.3:1 on counter |
| `--muted` | #5D6A60 | meta | 5.1:1 on counter |
| `--saffron` | #F2B33D | ticks, highlights (fills only, never text) | ink on saffron 8.5:1 |
| `--tomato` | #B8381F | timers, primary buttons | 5.2:1 on counter; white on tomato 5.8:1 (darkened from #D9452B, which failed at 3.9:1) |

**Logo:** rounded geometric "Recipes"; the "i" dot is a tomato timer pie (quarter filled). Mark alone = the pie
inside a rounded square.

**Signature moment:** the toy box: real ingredients you can push around, and the recipe hero card that
grows to fill the screen.

**Borrowed from research:** Mob's round tick buttons and serving stepper, lusion's 3D-in-a-card and pointer physics,
Kitchen Stories' step focus, Ottolenghi's "let colour come from the food".

**Deliberately avoiding:** Mob's acid-lime clone (saffron/tomato from the food instead), uniform rounded-2xl
grid (bento with varied sizes), Lucide icons in tinted squares, gradient blobs, emoji as UI icons.
