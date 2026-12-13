"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore, ViewTransition } from "react";
import { LogoMark } from "@/components/Logo";
import { IconClose, IconClock, IconFilter, IconPlate, IconRows, IconSearch, IconTiles, IconTimer } from "@/components/Icons";
import { countLabel, formatServings, placeholderCaption, roundCropStyle } from "@/lib/format";
import { useKitchen } from "@/lib/kitchen";
import type { RecipeSummary } from "@/lib/recipes";

/** B's rhythm: rows alternate wide (7) + narrow (5) and narrow + wide; a lone last tile spans the row. */
function span(i: number, n: number) {
  if (i === n - 1 && i % 2 === 0) return "lg:col-span-12";
  const wideFirst = Math.floor(i / 2) % 2 === 0;
  return (i % 2 === 0) === wideFirst ? "lg:col-span-7" : "lg:col-span-5";
}

/** Small cobalt rim with a pomegranate arc: the plate's progress ring, at badge size. */
function RimProgress({ value }: { value: number }) {
  const r = 9;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 24 24" className="size-5 -rotate-90" aria-hidden="true">
      <circle cx="12" cy="12" r={r} fill="none" stroke="var(--cobalt)" strokeOpacity="0.3" strokeWidth="2.5" />
      <circle
        cx="12"
        cy="12"
        r={r}
        fill="none"
        stroke="var(--pomegranate)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray={`${c * value} ${c}`}
      />
    </svg>
  );
}

function RecipeTile({ r, index, total }: { r: RecipeSummary; index: number; total: number }) {
  const { done } = useKitchen(r.slug);
  const progress = r.stepCount ? done.length / r.stepCount : 0;
  const time = r.totalTime ?? r.cookTime;
  const servings = formatServings(r.servings);
  const cls = span(index, total);
  const wide = cls !== "lg:col-span-5";

  return (
    <li className={`min-w-0 ${cls}`}>
      <Link
        href={`/recipes/${r.slug}`}
        transitionTypes={["nav-forward"]}
        className="tile group flex h-full min-w-0 flex-col overflow-hidden rounded-[4px] bg-paper shadow-[inset_0_0_0_1px_var(--line)]"
      >
        <ViewTransition name={`plate-${r.slug}`} share="morph" default="none">
          <div className={`relative overflow-hidden bg-sand-deep ${wide ? "aspect-[16/10]" : "aspect-[4/3] lg:aspect-[16/12.4]"}`}>
            {r.image ? (
              <Image
                src={`/images/${r.image}`}
                alt={r.title}
                fill
                sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw"
                className="tile-photo object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                <LogoMark className="size-12 opacity-70" />
                <p className="max-w-[28ch] text-sm text-ink/80">{placeholderCaption(r.slug, r.title)}</p>
              </div>
            )}
          </div>
        </ViewTransition>
        <div className="flex min-w-0 flex-1 flex-col border-t-2 border-cobalt p-5 sm:p-7">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
            <span className="tnum font-serif text-base font-semibold text-cobalt">{String(index + 1).padStart(2, "0")}</span>
            {r.tags.length > 0 && <span className="text-olive">{r.tags.join(" · ")}</span>}
            {progress > 0 && (
              <span className="ms-auto inline-flex items-center gap-1.5 font-medium text-pomegranate">
                <RimProgress value={progress} />
                {done.length}/{r.stepCount} שלבים
              </span>
            )}
          </div>
          <h3 className="mt-2 font-serif text-[clamp(1.6rem,2.3vw,2.1rem)] leading-[1.15] font-bold text-ink transition-colors duration-200 group-hover:text-cobalt">
            {r.title}
          </h3>
          {r.description && <p className="measure mt-2 line-clamp-2 text-muted">{r.description}</p>}
          <ul className="mt-auto flex flex-wrap gap-x-5 gap-y-1.5 pt-4 text-sm text-ink">
            {time && (
              <li className="flex items-center gap-1.5">
                <IconClock className="size-[18px] text-cobalt" />
                {time}
              </li>
            )}
            {servings && (
              <li className="flex items-center gap-1.5">
                <IconPlate className="size-[18px] text-cobalt" />
                {servings}
              </li>
            )}
            <li className="flex items-center gap-1.5">
              <IconTimer className="size-[18px] text-cobalt" />
              {r.timerCount > 0 ? countLabel(r.timerCount, "טיימר אחד", "טיימרים") : `${r.stepCount} שלבים`}
            </li>
          </ul>
        </div>
      </Link>
    </li>
  );
}

/* ---------- Compact view (phones): remembered on this device ---------- */
type View = "tiles" | "list";
const VIEW_KEY = "recipes:view";
const VIEW_EVENT = "recipes:view-change";

function subscribeView(cb: () => void) {
  window.addEventListener(VIEW_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(VIEW_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
function readView(): View {
  try {
    return localStorage.getItem(VIEW_KEY) === "list" ? "list" : "tiles";
  } catch {
    return "tiles";
  }
}
function setView(v: View) {
  try {
    localStorage.setItem(VIEW_KEY, v);
  } catch {}
  window.dispatchEvent(new Event(VIEW_EVENT));
}

/** One compact row: a small plate-rimmed photo, title, and the essentials. */
function RecipeRow({ r }: { r: RecipeSummary }) {
  const { done } = useKitchen(r.slug);
  const progress = r.stepCount ? done.length / r.stepCount : 0;
  const time = r.totalTime ?? r.cookTime;
  return (
    <li>
      <Link
        href={`/recipes/${r.slug}`}
        className="row flex min-h-[88px] items-center gap-4 border-b border-line py-3 active:bg-sand-deep/50"
      >
        <span className="relative size-16 shrink-0 overflow-hidden rounded-full bg-sand-deep shadow-[0_0_0_2px_var(--paper),0_0_0_3.5px_var(--cobalt)]">
          {r.image ? (
            <Image src={`/images/${r.image}`} alt="" fill sizes="96px" className="object-cover" style={roundCropStyle(r.image)} />
          ) : (
            <LogoMark className="absolute inset-0 m-auto size-8 opacity-70" />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 font-serif text-[1.15rem] leading-snug font-bold text-ink">{r.title}</span>
          <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[0.85rem] text-muted">
            {time && (
              <span className="flex items-center gap-1">
                <IconClock className="size-4 text-cobalt" />
                {time}
              </span>
            )}
            {r.timerCount > 0 && (
              <span className="flex items-center gap-1">
                <IconTimer className="size-4 text-cobalt" />
                {countLabel(r.timerCount, "טיימר אחד", "טיימרים")}
              </span>
            )}
            {progress > 0 && (
              <span className="flex items-center gap-1 font-medium text-pomegranate">
                <RimProgress value={progress} />
                {done.length}/{r.stepCount}
              </span>
            )}
          </span>
        </span>
      </Link>
    </li>
  );
}

function ViewToggle({ view }: { view: View }) {
  const opts: { v: View; label: string; Icon: typeof IconTiles }[] = [
    { v: "tiles", label: "כרטיסים", Icon: IconTiles },
    { v: "list", label: "רשימה", Icon: IconRows },
  ];
  return (
    <div role="group" aria-label="תצוגת המתכונים" className="inline-flex rounded-[4px] bg-sand p-1 shadow-[inset_0_0_0_1px_var(--line)] md:hidden">
      {opts.map(({ v, label, Icon }) => (
        <button
          key={v}
          type="button"
          aria-pressed={view === v}
          onClick={() => setView(v)}
          className={`inline-flex min-h-11 items-center gap-2 rounded-[3px] px-4 text-[0.95rem] transition-colors duration-150 ${
            view === v ? "bg-cobalt text-white" : "text-ink"
          }`}
        >
          <Icon className="size-5" />
          {label}
        </button>
      ))}
    </div>
  );
}

function FilterChip({ label, count, on, onClick }: { label: string; count?: number; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`inline-flex min-h-11 items-center gap-2 rounded-[4px] px-3.5 text-[0.95rem] transition-colors duration-150 ${
        on
          ? "bg-pomegranate text-white"
          : "bg-sand text-ink shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1.5px_var(--cobalt)]"
      }`}
    >
      {label}
      {count !== undefined && <span className={`tnum text-xs ${on ? "text-white/85" : "text-muted"}`}>{count}</span>}
    </button>
  );
}

function countBy(lists: string[][]) {
  const counts = new Map<string, number>();
  for (const list of lists) for (const x of list) counts.set(x, (counts.get(x) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "he"));
}

const MOM = "אמא";

export default function RecipeBrowser({ recipes }: { recipes: RecipeSummary[] }) {
  const [query, setQuery] = useState("");
  const view = useSyncExternalStore(subscribeView, readView, () => "tiles" as View);
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [activeIngredients, setActiveIngredients] = useState<string[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelQuery, setPanelQuery] = useState("");

  const allTags = useMemo(() => countBy(recipes.map((r) => r.tags)), [recipes]);
  // Mom's recipes get their own one-tap toggle beside the filter button, so the tag stays out of the panel.
  const panelTags = allTags.filter(([t]) => t !== MOM);
  const momCount = recipes.filter((r) => r.tags.includes(MOM)).length;
  const allIngredients = useMemo(() => countBy(recipes.map((r) => r.ingredientIndex)), [recipes]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  // Photos lead the grid (B's order), so the big tiles never open on a placeholder.
  const visible = [...recipes]
    .sort((a, b) => Number(!!b.image) - Number(!!a.image))
    .filter(
      (r) =>
        activeTags.every((t) => r.tags.includes(t)) &&
        activeIngredients.every((i) => r.ingredientIndex.includes(i)) &&
        words.every((w) => r.searchText.includes(w)),
    );
  const activeCount = activeTags.length + activeIngredients.length;
  const momOn = activeTags.includes(MOM);
  const panelCount = activeCount - (momOn ? 1 : 0);
  const filtering = activeCount > 0 || words.length > 0;

  const toggle = (set: typeof setActiveTags) => (x: string) =>
    set((cur) => (cur.includes(x) ? cur.filter((y) => y !== x) : [...cur, x]));
  const toggleTag = toggle(setActiveTags);
  const toggleIngredient = toggle(setActiveIngredients);
  const clear = () => {
    setActiveTags([]);
    setActiveIngredients([]);
    setQuery("");
  };
  const panelWords = panelQuery.trim();
  const shownIngredients = panelWords ? allIngredients.filter(([name]) => name.includes(panelWords)) : allIngredients;

  return (
    <>
      <section id="recipes" aria-labelledby="all-title" className="scroll-mt-4 bg-paper">
        <div className="ceramic-rule" aria-hidden="true" />
        <div className="mx-auto grid max-w-[1312px] grid-cols-1 gap-8 px-5 py-12 md:grid-cols-12 md:gap-10 md:px-10 md:py-16">
          <div className="min-w-0 md:col-span-4">
            <h2 id="all-title" className="font-serif text-[2.5rem] leading-tight font-bold text-cobalt md:text-5xl">
              כל המתכונים
            </h2>
            <p className="mt-2 text-muted">
              {recipes.length} מתכונים, {recipes.reduce((n, r) => n + r.timerCount, 0)} שלבים עם טיימר
            </p>
          </div>
          <div className="min-w-0 md:col-span-8">
            <label htmlFor="recipe-search" className="sr-only">
              חיפוש מתכונים
            </label>
            <div className="flex gap-1.5 sm:gap-3">
              <div className="relative min-w-0 flex-1">
                <IconSearch className="pointer-events-none absolute inset-y-0 start-3.5 my-auto size-5 text-cobalt sm:start-4 sm:size-6" />
                <input
                  id="recipe-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="חיפוש מתכון או מצרך…"
                  autoComplete="off"
                  className="h-16 w-full rounded-[4px] border-[1.5px] border-cobalt/70 bg-paper ps-11 pe-3 text-base text-ink sm:ps-13 sm:pe-4 sm:text-lg placeholder:text-muted focus:border-cobalt focus:outline-3 focus:outline-offset-2 focus:outline-pomegranate"
                />
              </div>
              <button
                type="button"
                onClick={() => setPanelOpen((o) => !o)}
                aria-expanded={panelOpen}
                aria-controls="filter-panel"
                className={`inline-flex h-16 shrink-0 items-center gap-2 rounded-[4px] border-[1.5px] px-3.5 text-lg font-medium transition-colors duration-150 sm:px-5 ${
                  panelOpen || panelCount > 0
                    ? "border-cobalt bg-cobalt text-white"
                    : "border-cobalt/70 bg-paper text-cobalt hover:border-cobalt"
                }`}
              >
                <IconFilter className="size-6" />
                <span className="max-sm:sr-only">סינון</span>
                {panelCount > 0 && (
                  <span className="tnum inline-flex size-6 items-center justify-center rounded-full bg-pomegranate text-sm text-white">
                    {panelCount}
                  </span>
                )}
              </button>
              {momCount > 0 && (
                <button
                  type="button"
                  onClick={() => toggleTag(MOM)}
                  aria-pressed={momOn}
                  aria-label={`המתכונים של אמא (${momCount})`}
                  className={`inline-flex h-16 shrink-0 items-center gap-2 rounded-[4px] border-[1.5px] px-3.5 text-lg font-semibold transition-colors duration-150 sm:px-5 ${
                    momOn
                      ? "border-pomegranate bg-pomegranate text-white"
                      : "border-pomegranate/70 bg-paper text-pomegranate hover:border-pomegranate"
                  }`}
                >
                  אמא
                  <span className={`tnum text-sm font-normal max-sm:hidden ${momOn ? "text-white/85" : "text-muted"}`}>{momCount}</span>
                </button>
              )}
            </div>

            {panelOpen && (
              <div
                id="filter-panel"
                role="region"
                aria-label="סינון לפי מצרכים וסוג"
                onKeyDown={(e) => e.key === "Escape" && setPanelOpen(false)}
                className="slide-up-in mt-3 rounded-[4px] bg-paper p-4 shadow-[inset_0_0_0_1.5px_var(--cobalt)] sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-serif text-xl font-bold text-cobalt">מצרכים</h3>
                  <label htmlFor="ingredient-search" className="sr-only">
                    חיפוש מצרך
                  </label>
                  <input
                    id="ingredient-search"
                    type="search"
                    value={panelQuery}
                    onChange={(e) => setPanelQuery(e.target.value)}
                    placeholder="חיפוש מצרך…"
                    autoComplete="off"
                    className="h-11 w-full rounded-[4px] border border-line bg-sand px-3 text-base text-ink placeholder:text-muted focus:border-cobalt focus:outline-2 focus:outline-offset-1 focus:outline-pomegranate sm:w-56"
                  />
                </div>
                <div className="mt-3 flex max-h-64 flex-wrap gap-2 overflow-y-auto p-0.5" role="group" aria-label="מצרכים">
                  {shownIngredients.length === 0 ? (
                    <p className="py-2 text-muted">אין מצרך כזה ברשימה.</p>
                  ) : (
                    shownIngredients.map(([name, count]) => (
                      <FilterChip
                        key={name}
                        label={name}
                        count={count}
                        on={activeIngredients.includes(name)}
                        onClick={() => toggleIngredient(name)}
                      />
                    ))
                  )}
                </div>
                {panelTags.length > 0 && (
                  <>
                    <h3 className="mt-5 font-serif text-xl font-bold text-cobalt">סוג</h3>
                    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="סוג">
                      {panelTags.map(([tag, count]) => (
                        <FilterChip key={tag} label={tag} count={count} on={activeTags.includes(tag)} onClick={() => toggleTag(tag)} />
                      ))}
                    </div>
                  </>
                )}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  {panelCount > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTags((cur) => cur.filter((t) => t === MOM));
                        setActiveIngredients([]);
                      }}
                      className="btn btn-quiet underline underline-offset-4"
                    >
                      ניקוי הסינון
                    </button>
                  ) : (
                    <span />
                  )}
                  <button type="button" onClick={() => setPanelOpen(false)} className="btn btn-primary">
                    {visible.length === 0 ? "אין מתכונים מתאימים" : `הצגת ${countLabel(visible.length, "מתכון אחד", "מתכונים")}`}
                  </button>
                </div>
              </div>
            )}

            {!panelOpen && panelCount > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="סינון פעיל">
                {[...activeIngredients.map((x) => ["i", x] as const), ...activeTags.filter((x) => x !== MOM).map((x) => ["t", x] as const)].map(([kind, x]) => (
                  <button
                    key={kind + x}
                    type="button"
                    onClick={() => (kind === "i" ? toggleIngredient(x) : toggleTag(x))}
                    aria-label={`הסרת ${x} מהסינון`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] bg-pomegranate px-3 text-[0.95rem] text-white"
                  >
                    {x}
                    <IconClose className="size-4" />
                  </button>
                ))}
                <button type="button" onClick={clear} className="btn btn-quiet underline underline-offset-4">
                  ניקוי
                </button>
              </div>
            )}
            <p className="sr-only" aria-live="polite">
              {filtering ? `נמצאו ${visible.length} מתכונים` : ""}
            </p>
          </div>
        </div>
      </section>

      <section aria-label="המתכונים" className="relative">
        <div className="ceramic-rule" aria-hidden="true" />
        <div className="mx-auto max-w-[1312px] px-5 py-8 md:px-10 md:py-16">
          {visible.length === 0 ? (
            <div className="flex flex-col items-start gap-4 py-10">
              <p className="font-serif text-2xl text-ink">לא מצאנו מתכון כזה. אולי מצרך אחר?</p>
              <button type="button" onClick={clear} className="btn btn-secondary">
                ניקוי
              </button>
            </div>
          ) : (
            <>
              <div className="mb-5 flex items-center justify-between md:hidden">
                <p className="text-sm text-muted">{countLabel(visible.length, "מתכון אחד", "מתכונים")}</p>
                <ViewToggle view={view} />
              </div>
              {/* The compact list exists on phones only; from md up the tiles always show. */}
              {view === "list" && (
                <ul className="border-t border-line md:hidden">
                  {visible.map((r) => (
                    <RecipeRow key={r.slug} r={r} />
                  ))}
                </ul>
              )}
              <ul className={`grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-7 ${view === "list" ? "max-md:hidden" : ""}`}>
                {visible.map((r, i) => (
                  <RecipeTile key={r.slug} r={r} index={i} total={visible.length} />
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  );
}
