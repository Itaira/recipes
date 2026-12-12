# Compliance: legal & compliance review (phase 3)

Back to [main.md](main.md) · Related: [brief.md](brief.md). Researched 2026-12-12 against live sources.

> **This is not legal advice.** It is a research summary to guide the build. Items marked
> **VERIFY WITH COUNSEL** are uncertain; if the site ever turns commercial (ads, selling, a business
> behind it) or starts collecting data, redo this review and have a lawyer check it.

**Facts this review relies on** (checked 2026-12-12): one private owner in Israel, personal use;
public URL shared with a few friends; no accounts, forms, payments, ads, analytics or newsletter.
The live site sets **no cookies** (`curl -I` shows no `Set-Cookie`), is HTTPS with HSTS, and loads
fonts through `next/font` (self-hosted at build time, so no Google requests from visitors' browsers).
Recipe `source` fields credit tekoafarms.co.il, hashulchan.co.il, haaretz.co.il and a Facebook reel.

## Jurisdictions

- **Israel only.** The owner is in Israel and visitors are the owner plus friends in Israel; the UI is
  Hebrew only and nothing is aimed at the EU/US (confirmed in [brief.md](brief.md)). A friend abroad
  opening a link does not make the site target that country.
- The host (Vercel, US) processes request data under its own terms; see the privacy row below.

## Requirements

| Area | Requirement → feature | Required / advisable | Source |
|---|---|---|---|
| Accessibility | Build to **WCAG 2.2 AA** natively (covers IS 5568 = WCAG 2.0 AA): semantic HTML, `lang="he" dir="rtl"`, keyboard access, visible focus, skip link, alt text on every dish photo, 4.5:1 contrast, ≥24px targets (go 44px for kitchen use), timers announced via `aria-live`, no info by colour alone, `prefers-reduced-motion` turns off GSAP/Lenis/3D | **Advisable** (likely not legally required, see below; VERIFY WITH COUNSEL) | [Equal Rights for Persons with Disabilities Law §19ה, §19י](https://he.wikisource.org/wiki/חוק_שוויון_זכויות_לאנשים_עם_מוגבלות); [IS 5568 part 1, SII 2023](https://www.sii.org.il/he/lobby/standardization/standard-page?id=6753) |
| Accessibility | Timers: never auto-play sound without the user starting the timer; give a visual + `aria-live` alert, not only sound/vibration; pause/stop controls on every running timer (WCAG 2.2.2, 1.4.2) | Advisable | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| Accessibility | Optional "נגישות" page: short statement (built to WCAG 2.2 AA, known gaps, date checked, an email to report problems). No coordinator name/phone needed since the regulations likely don't apply | Advisable, low priority | [Kol Zchut on reg. 35 duties/exemptions](https://www.kolzchut.org.il/he/פטור_מחובת_הנגשה_לאתרי_אינטרנט_ואפליקציות) |
| Privacy | **Keep the site data-free**: no forms, analytics, Vercel Web Analytics/Speed Insights, third-party embeds (no embedded Facebook reel, YouTube, maps) or external fonts/scripts. This is what keeps a privacy policy unnecessary | Required to keep the "no policy needed" position | [Privacy Protection Law, Amendment 13 (LoC summary)](https://www.loc.gov/item/global-legal-monitor/2025-11-17/israel-amendment-to-privacy-protection-law-goes-into-effect/); [PPA](https://www.gov.il/en/departments/the_privacy_protection_authority) |
| Privacy | **localStorage** for timer state: store only timer data (step id, end time, paused state), never names/notes; clear finished timers; key prefix `recipes:` | Advisable (no personal data → no consent needed) | [PPA consent position, Feb 2026 (Gornitzky summary)](https://www.gornitzky.com/israeli-privacy-protection-authority-publishes-new-guidance-on-obtaining-consent/) |
| Privacy | **Notifications**: ask for permission only when the user taps "start timer" (or a "notify me" toggle), never on page load; use local `new Notification()` only, no push service/subscription endpoint (that would send a device token to a server). Work fully if permission is denied | Advisable (browser handles consent; no data leaves the device) | [MDN Notification API](https://developer.mozilla.org/en-US/docs/Web/API/Notification/requestPermission_static) |
| Privacy | **Wake Lock / Web Share / copy link**: run only on user action; nothing is sent to the server. Shared URLs carry no tracking params | Advisable | [MDN Screen Wake Lock](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API) |
| Privacy | **Vercel request logs**: Vercel processes visitor IPs/user agents as host. Hobby keeps runtime logs **1 hour**; don't enable log drains, Observability Plus or `console.log` of request headers | Advisable | [Vercel runtime logs](https://vercel.com/docs/logs/runtime); [Vercel privacy policy](https://vercel.com/legal/privacy-policy) |
| Copyright | **Recipes**: keep ingredients/quantities/steps (facts and methods, unprotected) but **write steps in your own words**; never paste the source's prose, intro stories or photos | Required (copying expression infringes) | [Copyright Law 2007 §5](https://he.wikisource.org/wiki/חוק_זכות_יוצרים) |
| Copyright | **Credit line** per adapted recipe: "מבוסס על / בהשראת <source name>" with a plain link to the original (already in data as `source`). Render it visibly on the recipe page, not only in metadata | Advisable (moral right of attribution applies where expression is used; good faith for facts) | [Copyright Law §46 moral right](https://he.wikisource.org/wiki/חוק_זכות_יוצרים) |
| Copyright | **Facebook reel**: link to it only; don't embed it, download the video or use frames/screenshots as images | Required (no licence to reuse the video) | Copyright Law §11 (exclusive rights), same source |
| Copyright | **Photos**: only AI-generated images (or owner's own photos). Don't use a source site's photo as an image-to-image input or prompt "like the photo on X"; keep generation prompts generic. Keep the prompt + tool name per image in the repo | Required (no third-party photos); prompt hygiene advisable | [MoJ opinion on ML and copyright, Dec 2022 (Pearl Cohen summary)](https://www.pearlcohen.com/israeli-ministry-of-justice-opines-on-fair-use-of-copyrighted-content-for-ai-ml-training/): covers training only; outputs judged case by case |
| Copyright | **AI image terms**: check the generator's terms allow this use (most allow personal and commercial use of outputs). Ownership of AI output is unsettled in Israel. VERIFY WITH COUNSEL only if images are ever reused commercially | Advisable | Same MoJ opinion; tool's own ToS |
| Transparency | Small caption or footer line "התמונות נוצרו בבינה מלאכותית" so friends don't take a render for the real dish | Advisable (no Israeli rule requires it) | n/a (good practice) |
| Indexing | Add `robots: { index: false, follow: false }` in Next metadata (sets `<meta name="robots" content="noindex">`). Do **not** block via `robots.txt` Disallow, so WhatsApp link previews still work | Advisable: matches "personal, not for the public", keeps adapted recipes out of search results | [Google: block indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |

## Not required (with reasons)

- **Accessibility regulations (reg. 35 / IS 5568) and an accessibility statement with a coordinator.**
  The duty falls on whoever provides a "public service", defined as one "intended for the public or an
  indefinite part of it" (§19ה, §19י). A private, non-commercial collection for the owner and named friends is
  most likely outside that. (§19ד says profit doesn't matter, so the reason is the audience, not the price.)
  The listed exemptions (exempt dealer, turnover under ₪120k, ≤500 registered users) don't fit a non-business
  site without accounts, so the scope argument is what carries it. **VERIFY WITH COUNSEL** if the site is
  promoted publicly or indexed.
- **Privacy policy.** Amendment 13 (in force 14 Aug 2025) attaches the notice duty to collecting personal data
  from people. The site collects none (no forms, cookies or analytics); localStorage stays on the device and
  holds no personal data. The law has long excluded "a collection for personal use not for business purposes"
  from the database definition ([WIPO text](https://www.wipo.int/wipolex/en/text/347462)); commentators say the
  exclusion survives Amendment 13 ([Baker McKenzie](https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/emea/israel/topics/key-definitions)),
  but the amended Hebrew text was not checked: **VERIFY WITH COUNSEL**. Vercel's own logs are covered by
  Vercel's privacy policy. **Adding any form, analytics or embed reopens this.**
- **Cookie banner / consent tool.** Israeli law has no cookie-specific rule; the PPA's 2020 recommendation and
  Feb 2026 consent position concern cookies/tracking that process personal data
  ([Baker McKenzie](https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/emea/israel/topics/cookies-online-tracking-and-direct-marketing)).
  The site sets none. A banner would be noise.
- **Terms of use, Communications Law §30A (spam) opt-in, Consumer Protection disclosures, business identity,
  cancellation policy.** No transactions, accounts, marketing messages or business.
- **Database registration / DPO.** Not a database under the law; Amendment 13 limits registration to data-broker
  style databases over 10,000 people.
- **EU (GDPR/ePrivacy/EAA) and US (ADA/CCPA).** Not targeted; no business, no data.

## Build list for the full site

1. WCAG 2.2 AA baseline (table row 1) + timer alert rules (row 2); test with keyboard, VoiceOver and axe.
2. `prefers-reduced-motion`: disable Lenis smooth scroll, GSAP scroll scenes and R3F animation; content and timers work without them.
3. Timer state in localStorage under `recipes:timers`, timer data only; remove on finish/reset.
4. Notification permission requested on first timer start only; graceful fallback when denied; no push.
5. Wake Lock requested when cook mode opens, released on exit/visibility change; toggle visible.
6. Share: `navigator.share` → clipboard fallback; plain URL, no query params.
7. Recipe page credit line "מבוסס על / בהשראת …" with link (`rel="noopener"`), visible near the title or end of method.
8. Reel source: link only. No embeds anywhere.
9. Images: AI-generated only; store prompt + tool per image (e.g. `docs/image-prompts.md` or a field in the recipe JSON); `alt` text describing the dish in Hebrew.
10. Footer line: "אתר מתכונים אישי · התמונות נוצרו בבינה מלאכותית · מתכונים מעובדים עם קרדיט למקור".
11. `robots: { index: false, follow: false }` in `app/layout.tsx` metadata; keep OG tags.
12. No analytics, Speed Insights, log drains or third-party scripts; fonts stay on `next/font`.
13. Optional: `/accessibility` ("נגישות") page with the short statement and a contact email.

## Build list for the 3 design variations

- **No stub pages needed.** Each variation only needs: native accessible markup (row 1), reduced-motion
  off-switch, the credit line on the recipe page, and the one-line footer from item 10.
- Use AI or placeholder images only; no photos pulled from source sites, even as mock-ups.

## Notes for the owner

- You don't need a privacy policy, cookie banner or formal accessibility statement **as long as the site stays
  personal and data-free**. Adding a contact form, analytics, comments, ads, or promoting it publicly changes that; ask for a re-review.
- Rewrite recipe steps in your own words and keep the source credit. Ingredient lists and methods are facts;
  the original wording, stories and photos are not yours to copy.
- Never use a screenshot from the Facebook reel or a recipe site as a dish photo.
- Accessibility is built in because it also makes the site easier to cook from (big targets, clear timers),
  not because the law demands it here.
- Uncertain points to raise with a lawyer if the site's use changes: scope of the accessibility duty for a public
  URL, and the Amendment 13 personal-use exclusion wording.
