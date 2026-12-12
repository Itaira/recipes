# Direction A · Ceramic Table

Back to [main.md](../main.md) · built on [brief](../brief.md) and [research](../research/inspiration.md).

**Style name:** Ceramic Table: editorial, generous, the colours of a Jerusalem ceramic plate.
**Target feeling:** warm, composed, generous.
**Why:** the client wants it "organized … explained well and professional" and "homey and warm".
Editorial structure (Bon Appétit's split hero, NYT's serif/sans authority) gives *organized and
professional*; the hand-painted Armenian-ceramic palette of Jerusalem kitchens gives *homey* without the
cream+terracotta cliché. Research gap: no food site has real motion, so the motion here is
calm but present.

**Hero layout (recipe page):** text beside photo. Title block on the right (Hebrew start side):
tag line, huge serif title, one-line description, meta row (time · servings · steps count),
Share + "start cooking" buttons. Photo on the left, set in a circular "plate" mask with a thin
cobalt rim; it overlaps the cream band below by ~80px.
```
┌──────────────────────────────────────────────┐
│     ╭──────────╮        מרק · בצל             │
│    ╱  PHOTO     ╲       מרק בצל צרפתי (huge)  │
│   │  (plate      │      one-line description  │
│    ╲  mask)     ╱       ⏱ 1:40 · 🍽 4 · 7 שלבים│
│     ╰──────────╯        [שיתוף] [מתחילים לבשל]│
└──────────────────────────────────────────────┘
```
Home hero: oversized "Recipes" wordmark with the newest dish on a plate, which rotates slowly as you scroll.

**Motion level:** 3 · **Libraries:** GSAP + ScrollTrigger + SplitText, Lenis, View Transitions API.

**Motion plan**
1. *Plate spin-in* (load, 900ms, `power2.out`): the photo plate scales 0.92→1 and rotates −8°→0 while
   the title reveals line by line (SplitText, 60ms stagger). From Graza/lusion headline reveals.
2. *Slow plate rotation on scroll* (home): the hero plate turns ~25° across the first viewport. Calm, like a lazy Susan.
3. *Pinned ingredients* (scroll, desktop): ingredients column pins (ScrollTrigger) while steps scroll;
   a thin cobalt progress line on the column edge fills with step progress. From NYT/Mob split layout.
4. *Card → hero morph* (navigation): the card's plate photo morphs into the recipe hero plate
   (View Transitions, 450ms). Research gap.
5. *Timer ring* (tap): ring draws clockwise, numerals tick with `tabular-nums`; on finish the ring
   pulses twice and the step card gets a cobalt check.
**Reduced-motion fallback:** no Lenis, no rotation or spin, titles static, View Transition becomes an
instant swap, timer ring updates without easing.

**Concept line:** "Set the table: every recipe served on its own plate, the page as calm as a Friday lunch."

**Levers**
- Motion: 600–900ms, `power2.inOut`, drift not bounce.
- Density: airy; max text width 68ch; ingredients and steps in a 5/7 split.
- Shape: circles (plates) against straight editorial rules; 4px radii on buttons, never pill.
- Color: tahini sand ground, cobalt ink, pomegranate accent used only for timers and active states.
- Type: high-contrast serif display at 3–4× body size; humanist sans for UI.
- Rhythm: asymmetric; sections alternate full-bleed sand / white panels with a ceramic-pattern rule.
- Imagery: overhead dishes on ceramic plates, natural daylight, circular crop.
- Voice: warm, short Hebrew imperatives ("מתחילים לבשל", "שולחים לחבר").

**Type pairing:** **Noto Serif Hebrew** (variable 100–900; display at 700–800) + **IBM Plex Sans Hebrew**
(UI/body 400/500/600). Both Google Fonts. Logo Latin: **Fraunces** 600 soft (Google), lowercase "recipes".

**Palette** (contrast vs ground checked with WCAG formula)
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--sand` | #F3EADB | page ground | — |
| `--paper` | #FFFDF8 | cards, panels | — |
| `--cobalt` | #1F3F8C | text-strong, rules, logo | 8.2:1 on sand |
| `--ink` | #23201C | body text | 13.6:1 on sand |
| `--muted` | #6B6157 | meta text | 5.1:1 on sand |
| `--pomegranate` | #B3263B | timers, active, focus | 5.4:1 on sand / white text on it 6.4:1 |
| `--olive` | #5E6B3A | tags, success check | 4.8:1 on sand |

**Logo:** lowercase serif "recipes"; the dot of the "i" is a small cobalt ring with a pomegranate quarter
filled (a timer at 15 minutes, and a plate seen from above). Mark alone = that ring.

**Signature moment:** the plate: every dish photo lives in a rotating ceramic plate, and the plate rim
doubles as the recipe's progress ring as you tick steps.

**Borrowed from research:** Bon Appétit split hero, NYT serif/sans pairing and Cook Mode, Mob tick
targets, HaShulchan's rustic ceramic plates (as palette source, not photos), Our Place palette logic.

**Deliberately avoiding:** cream+light serif+terracotta "AI" look (sand + cobalt instead); magazine promo
strips; uppercase eyebrow labels; uniform rounded-2xl card grids; emoji icons (custom line icons).
