# Recipes

My family's recipe book as a website. Every recipe is tidied up into a consistent format, and a cooking mode walks you through it one step at a time, with a built-in timer for every step that has a time.

**Live:** [recipes-azure-seven.vercel.app](https://recipes-azure-seven.vercel.app)

<p align="center">
  <img src=".github/readme/desktop.jpg" alt="A recipe page on desktop: title, times, servings, ingredients and steps" width="100%">
</p>

<p align="center">
  <img src=".github/readme/phone.jpg" alt="Home page, a recipe and cooking mode with a step timer on a phone" width="100%">
</p>

## What it does

- **34 recipes**, most of them my mom's, collected from the links she sent, rewritten in our own words and credited to their sources.
- **Cooking mode.** One step per screen in large type. Steps with a time get a one-tap timer, and several timers can run at once while you move ahead. It alerts you when a timer finishes, and the ingredients are one tap away.
- **Browse and filter** by tag and category, with a one-tap toggle for mom's recipes.
- **Share** any recipe from the phone's share sheet.
- **Hebrew, right to left**, designed for a phone held in one hand at the stove.

## How it's built

- **Recipes are plain JSON files** in `recipes/`, one per dish, validated against a fixed format: ingredients, steps, optional per-step times, tags, a source and an image credit. Adding a recipe means adding a file, and every page is generated statically at build time.
- **A consistent look.** The site's visual style is cobalt-and-white ceramic plates on sand-coloured linen. Every dish photo is generated in that same style from a written art direction, so the collection looks like one cookbook rather than a pile of screenshots. No photos are taken from other sites.
- **Design process.** Three visual directions were built as working prototypes and compared on phone and desktop before one was chosen ("Ceramic Table").
- **No dependencies beyond Next.js and React.** Timers, alerts and the cooking flow are written from scratch.

## Tech

Next.js 16 (static generation) · React 19 · TypeScript · Tailwind CSS 4 · Vercel

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

The recipe format and the workflow for adding a dish are in [docs/recipe-format.md](docs/recipe-format.md).
