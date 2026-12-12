# Direction B · Night Kitchen

Back to [main.md](../main.md) · built on [brief](../brief.md) and [research](../research/inspiration.md).

**Style name:** Night Kitchen: cinematic, warm low light, the stove as the only lamp.
**Target feeling:** immersive, intimate, warm.
**Why:** the client asked for "more immersive" motion and a "modern, proffesional, homey and warm"
feel. igloo.inc shows how a scroll-built 3D object holds attention. Here it's warm, not cold: the
kitchen at night, lit by amber. Dark backgrounds make food photos glow (NYT's dark-pan photos).
For cooking, a dark UI is easy on the eyes in a dim kitchen.

**Hero layout (recipe page):** full-bleed photo, 85vh, with a slow push-in; a dark gradient at the
bottom; the title card overlaps the photo's bottom edge (charcoal glass panel, not frosted blur):
```
████████████████████████████████████████████████
████████████  FULL-BLEED PHOTO (push-in)  ██████
████████████████████████████████████████████████
   ┌────────────────────────────────────────┐
   │ מרק בצל צרפתי (big serif)   ⏱ 1:40  🍽 4 │
   │ description…           [שיתוף] [בישול ▶] │
   └────────────────────────────────────────┘
```
Home hero: a real-time 3D scene (R3F). Low-poly ingredients from the collection (onion halves,
pasta shells, a basil leaf, a chilli, a beaten-egg ribbon) drift in darkness lit by a warm point light.
As you scroll they **gather and settle into a bowl** (scroll-scrubbed), then the recipe grid
rises out of the dark.

**Motion level:** 4 · **Libraries:** React Three Fiber + drei, GSAP + ScrollTrigger, Lenis.

**Motion plan**
1. *Ingredient assembly* (home, scroll-scrubbed 0–120vh, cinematic `power3.inOut`): ingredients drift
   (idle float), then converge into the bowl; camera dollies in. From igloo.inc.
2. *Ember glow* (pointer): the warm point light follows the pointer softly (lerp 0.06), so the scene feels
   candle-lit. From lusion's pointer reaction, slowed down.
3. *Photo push-in* (recipe load + scroll): hero photo scales 1.08→1.0 on load (1400ms), then parallax
   0.85× on scroll.
4. *Steps as scenes* (scroll): each step fades up from 24px with a soft amber underline drawing
   under the step's duration. Active step brightens, past steps dim to 60%.
5. *Timer ring* (tap): amber ring with a faint glow; on finish the screen edges flash amber twice
   (visual alert) + sound + vibration.
**Reduced-motion fallback:** the 3D scene is replaced by a static rendered poster of the bowl; no push-in or
parallax; steps appear without movement; timer finish = static amber border + `aria-live` text.
**Performance:** 3D lazy-loads after the headline/poster (poster is the LCP), DPR capped at 2,
`frameloop="demand"` when off-screen, a static fallback when `hardwareConcurrency < 4` or width < 400.

**Concept line:** "Cooking at night: the stove is the only light, and the food glows."

**Levers**
- Motion: slow and cinematic, 900–1400ms, `power3.inOut`; scroll-scrubbed.
- Density: low; one idea per screen on the home page; recipe page denser (it's for cooking).
- Shape: soft 10px radii, glass-free solid panels, circular timer rings.
- Color: near-black warm charcoal, amber light, parchment text, pomegranate for alerts.
- Type: heavy serif display (900) at 4× body, light sans body with generous 1.7 leading.
- Rhythm: full-bleed scenes alternating with tight content bands.
- Imagery: dark-background food photos, low-key side light, steam visible.
- Voice: quiet, sensory Hebrew ("הבצל מתקרמל לאט").

**Type pairing:** **Frank Ruhl Libre** 900/700 (display, Google) + **Noto Sans Hebrew** 300/400/600 (UI/body, Google).
Logo Latin: **Instrument Serif** italic (Google), "Recipes".

**Palette**
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--night` | #14110E | ground | — |
| `--coal` | #201B16 | panels, cards | — |
| `--parchment` | #F1E6D2 | body text | 15.2:1 on night |
| `--smoke` | #A99C8A | meta text | 7.0:1 on night (6.4:1 on coal) |
| `--amber` | #F0A540 | accent, timers, links | 9.1:1 on night; night text on amber 9.1:1 |
| `--pomegranate` | #E0574F | timer-done alert | 5.1:1 on night |
| `--basil` | #8DB580 | success, tags | 8.1:1 on night |

**Logo:** italic serif "Recipes" in parchment; the dot of the "i" is an amber glowing ring (timer). Mark
alone = the ring with a soft glow.

**Signature moment:** the ingredient assembly: scroll and the collection's ingredients come together
into a bowl in warm light.

**Borrowed from research:** igloo.inc scroll assembly + cinematic tempo, lusion pointer-reactive 3D, NYT
dark-pan photography, Graza's characterful serif headline.

**Deliberately avoiding:** cold grey 3D (it must feel warm), long loaders (content first, 3D after),
neon glow/glassmorphism, gradient blobs, uppercase eyebrows.
