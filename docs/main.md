# Recipe Box: project overview

A personal recipe organizer hosted on Vercel. The user sends recipes to Claude; Claude adds
them as files and redeploys. There is no database, login, or in-app editing.

## Current state (2026-12-12)

- Deployed to production with 4 recipes (all Hebrew). Minestrone and wings have no photo yet.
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
- Photos: `public/images/<slug>.jpg`, rendered with `next/image` (Vercel resizes them). The
  recipe page also uses the photo as its Open Graph image, so shared links show a preview
  (`metadataBase` in `app/layout.tsx` is the production URL).
- Use logical Tailwind classes (`ps-`, `pe-`, `ms-`, `me-`) rather than left/right ones, because the layout is RTL.

## Key decisions

- **Files, not a database**: recipes arrive through Claude, so git is the store and history.
  Revisit if in-app editing or uploads from a phone are wanted (would need a Marketplace DB).
- **No quantity scaling**: free-text ingredients keep the user's wording exactly; parsing
  units reliably is out of scope for now.

## Deploying

`vercel deploy --prod` from the repo root. Project `recipes` (Vercel scope itairas-projects), linked via `.vercel/` (git-ignored).
Production URL: https://recipes-azure-seven.vercel.app (public).
