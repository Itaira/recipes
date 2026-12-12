/** Client-safe formatting helpers (no fs). */

/** "15 דק׳", "7½ דק׳", "30 שנ׳". */
export function formatMinutes(minutes: number): string {
  if (minutes < 1) return `${Math.round(minutes * 60)} שנ׳`;
  const whole = Math.floor(minutes);
  const frac = minutes - whole;
  if (frac === 0) return `${whole} דק׳`;
  if (Math.abs(frac - 0.5) < 1e-6) return `${whole}½ דק׳`;
  return `${minutes.toFixed(1)} דק׳`;
}

/** mm:ss, or h:mm:ss over an hour. */
export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export function formatServings(servings?: string): string | undefined {
  if (!servings) return undefined;
  return /^\d+$/.test(servings) ? `${servings} מנות` : servings;
}

export function countLabel(n: number, one: string, many: string): string {
  return n === 1 ? one : `${n} ${many}`;
}

/** Art-directed placeholder captions for dishes still waiting for their photo. */
const PLACEHOLDER_CAPTIONS: Record<string, string> = {
  minestrone: "מינסטרונה · קערה רחבה, אור צד חם",
  "peanut-butter-hot-wings": "כנפיים · צלחת קרמיקה, אור יום מלמעלה",
};

export function placeholderCaption(slug: string, title: string): string {
  return PLACEHOLDER_CAPTIONS[slug] ?? `${title.split(/[–-]/)[0].trim()} · צילום מלמעלה, אור יום`;
}

/** Per-photo crop inside the round plate (e.g. to keep burned-in text out of the circle). */
export const PLATE_FOCUS: Record<string, { scale: number; origin: string }> = {
  // Per-photo crop tweaks for the round plate / thumbnails. Empty: the AI photos are composed centre-first.
};
