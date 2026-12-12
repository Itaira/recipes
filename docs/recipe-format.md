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
   - a photo the user sends;
   - the source's own photo of the finished dish (for a video, a paused frame of the finished
     dish, cropped to leave out the player UI);
   - otherwise leave `image` out (the card shows a placeholder) and tell the user. Never use a
     photo of a different dish.
5. Set `addedOn` to today's date (YYYY-MM-DD).
6. Run `npm run build`. It fails with a clear message if a recipe file is malformed.
7. Commit, then deploy (`vercel deploy --prod`) and give the user the link.

## Fields

| Field | Required | Notes |
|---|---|---|
| `title` | yes | |
| `addedOn` | yes | `YYYY-MM-DD` |
| `ingredients` | yes | List of strings, **or** list of groups `{ "title": "For the sauce", "items": [...] }` |
| `steps` | yes | Same shape as `ingredients`. Steps are numbered continuously across groups |
| `description` | no | One or two sentences; shown on the card |
| `tags` | no | Lowercased automatically. Prefer reusing existing tags (meal, cuisine, diet, main ingredient) |
| `servings`, `prepTime`, `cookTime`, `totalTime` | no | Free text, e.g. `"4"`, `"כשעה ו-40 דקות"`. A plain-number `servings` is shown as "4 מנות" |
| `source` | no | A URL (shown as a link) or text like `"מבוסס על hashulchan.co.il"` |
| `notes` | no | List of strings |
| `image` | yes* | File name in `public/images`. Build fails if the file is missing. *Leave out only when no photo of the dish exists yet |
| `imageCredit` | with image | Shown as "צילום: …" under the photo |

Search covers title, description, tags and ingredient text.

## Example

See `recipes/french-onion-soup.json` (grouped ingredients, photo, notes) and
`recipes/peanut-butter-hot-wings.json` (titled step groups).
