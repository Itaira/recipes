import type { CSSProperties } from "react";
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

/**
 * Where the food sits in each photo, for round crops (the plate and the list thumbnails).
 * x / y: the dish centre as a fraction of the photo's width / height. zoom: how much to enlarge so the food
 * fills the circle. aspect: photo width / height (all current photos are 3:2).
 */
export const PLATE_FOCUS: Record<string, { x: number; y: number; zoom: number; aspect?: number }> = {
  "minestrone.jpg": { x: 0.462, y: 0.49, zoom: 1.45 },
  "peanut-butter-hot-wings.jpg": { x: 0.47, y: 0.5, zoom: 1.35 },
  "french-onion-soup-2.jpg": { x: 0.345, y: 0.56, zoom: 1.45 },
  "creamy-caramelised-onion-spaghetti-2.jpg": { x: 0.458, y: 0.485, zoom: 1.4 },
  "beer-braised-beef.jpg": { x: 0.44, y: 0.51, zoom: 1.4 },
  "onion-quiche.jpg": { x: 0.37, y: 0.5, zoom: 1.25 },
  "shepherds-pie.jpg": { x: 0.42, y: 0.48, zoom: 1.2 },
  "vegetable-lasagna.jpg": { x: 0.37, y: 0.46, zoom: 1.2 },
  "spinach-pie.jpg": { x: 0.55, y: 0.45, zoom: 1.2 },
  "siniyeh.jpg": { x: 0.44, y: 0.55, zoom: 1.15 },
  "gluten-free-carrot-cake.jpg": { x: 0.33, y: 0.48, zoom: 1.25 },
  "quick-tiramisu.jpg": { x: 0.36, y: 0.66, zoom: 1.5 },
};

/**
 * Inline style that centres a photo's dish inside a square/round box: the image is sized larger than the box
 * and offset so the focus point lands in the middle. Without a focus entry the photo is simply centred.
 */
export function roundCropStyle(image: string): CSSProperties | undefined {
  const f = PLATE_FOCUS[image];
  if (!f) return undefined;
  const aspect = f.aspect ?? 1.5;
  // Never zoom out so far that the box shows past the photo's edge.
  const minZoom = Math.max(
    0.5 / (Math.min(f.x, 1 - f.x) * aspect),
    0.5 / Math.min(f.y, 1 - f.y),
    1 / aspect,
  );
  const z = Math.max(f.zoom, minZoom);
  const w = z * aspect * 100;
  const h = z * 100;
  return {
    width: `${w}%`,
    height: `${h}%`,
    left: `${50 - f.x * w}%`,
    top: `${50 - f.y * h}%`,
    right: "auto",
    bottom: "auto",
    maxWidth: "none",
    objectFit: "fill",
  };
}
