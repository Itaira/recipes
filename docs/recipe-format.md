# Recipe format & adding recipes

Back to [main.md](main.md).

## Workflow (how Claude adds a recipe)

The user sends a recipe in any shape: pasted text, a link, a photo, a rough list.

1. Turn it into a JSON file at `recipes/<slug>.json`, where `<slug>` is an **English**
   name in lowercase-words-with-dashes (e.g. `french-onion-soup.json`). The slug becomes the
   URL `/recipes/<slug>`.
2. **All recipe text is in Hebrew** (title, description, tags, ingredients, steps, notes).
   Translate English sources; use Hebrew units (כף, כפית, כוס, גרם, ק״ג, מ״ל, ליטר).
   Brand names (Frank's RedHot) and creator names stay as written.
3. Keep the source's quantities and meaning. Don't invent ingredients, times, servings or tips
   that the source doesn't give; leave optional fields out instead. Times summed from the
   source's own step times are fine.
4. **Every recipe gets a photo** in `public/images/<slug>.jpg` (≤1400px wide, JPEG), with
   `image` and `imageCredit` set. Where to get it, in order:
   - a photo the user sends, or
   - an AI photo: write a prompt in the site's style and give it to the user to generate in Gemini
     (AI Gateway needs a card on the account, which the user declined). Style suffix: "Professional
     editorial food photography for a cookbook, landscape 3:2. … Soft natural daylight from the side,
     gentle shadows, shallow depth of field, shot at a 45-degree angle. Warm sand-coloured linen
     tablecloth, with hand-painted cobalt-blue and white Jerusalem-style ceramics. Warm, appetizing,
     realistic colours. No text, no logos, no people, no hands." Save at 1600px wide, JPEG 82 (when replacing a photo, use a new file name such as `<slug>-2.jpg` so cached copies can't stick), and set
     `imageCredit` to "נוצר בבינה מלאכותית (Gemini)".
   - Never use a source site's photo or a video frame (compliance.md), and never a photo of a different dish.
     Until a photo exists, leave `image` out (the card shows a placeholder).
   - Add the dish's centre and a zoom to `PLATE_FOCUS` in `lib/format.ts` so the round plate and the list
     thumbnail show the food centred (x / y as fractions of the photo; zoom ≈ 1.35–1.45 fills the plate).
5. Fill `ingredientIndex`: one plain Hebrew name per ingredient (no amounts or prep), reusing the exact names
   already used in other recipes (e.g. always "בצל", "שום", "פלפל שחור"), so the home-page ingredient filter
   groups them. Run `grep -h -A40 '"ingredientIndex"' recipes/*.json` to see existing names.
6. Set `addedOn` to today's date (YYYY-MM-DD).
7. Run `npm run build`. It fails with a clear message if a recipe file is malformed.
8. Commit, then deploy (`vercel deploy --prod`) and give the user the link.

## Fields

| Field | Required | Notes |
|---|---|---|
| `title` | yes | |
| `addedOn` | yes | `YYYY-MM-DD` |
| `ingredients` | yes | List of strings, **or** list of groups `{ "title": "For the sauce", "items": [...] }` |
| `ingredientIndex` | yes (new recipes) | Plain names for the filter, e.g. `["בצל", "שום", "שמנת"]`. Same spelling across recipes |
| `steps` | yes | Same shape as `ingredients`; each item a string or `{ "text": "…", "minutes": 15 }` (minutes only when the source gives a time → step timer). Numbered continuously across groups |
| `description` | no | One or two sentences; shown on the card |
| `tags` | no | Lowercased automatically. Prefer reusing existing tags (meal, cuisine, diet, main ingredient) |
| `servings`, `prepTime`, `cookTime`, `totalTime` | no | Free text, e.g. `"4"`, `"כשעה ו-40 דקות"`. A plain-number `servings` is shown as "4 מנות" |
| `source` | no | A URL (shown as a link) or text like `"מבוסס על hashulchan.co.il"` |
| `notes` | no | List of strings |
| `image` | yes* | File name in `public/images`. Build fails if the file is missing. *Leave out only when no photo of the dish exists yet |
| `imageCredit` | with image | Shown as "צילום: …" under the photo |

Search covers title, description, tags, ingredient text and `ingredientIndex`.

## Example

See `recipes/french-onion-soup.json` (grouped ingredients, photo, notes) and
`recipes/peanut-butter-hot-wings.json` (titled step groups).
