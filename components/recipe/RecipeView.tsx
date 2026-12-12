"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Plate from "@/components/Plate";
import { IconArrowStart, IconCheck, IconClock, IconPan, IconPlate, IconShare, IconSteps } from "@/components/Icons";
import { notifyIfHidden, playChime, vibrate } from "@/lib/alerts";
import { countLabel, formatServings, placeholderCaption } from "@/lib/format";
import { kitchen, onTimerFinish, useKitchen } from "@/lib/kitchen";
import type { Recipe } from "@/lib/recipes";
import CookingView from "./CookingView";
import Ingredients from "./Ingredients";
import TimerControl from "./TimerControl";
import TimerDock from "./TimerDock";

export type FlatStep = { index: number; group: number; groupTitle?: string; text: string; minutes?: number };

function isUrl(s: string) {
  return /^https?:\/\//.test(s);
}

function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("he-IL", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${isoDate}T00:00:00Z`));
}

/** "שלב 2: הכנת הכנפיים" → "הכנת הכנפיים" (we number steps ourselves). */
function cleanGroupTitle(t?: string) {
  return t?.replace(/^שלב\s*\d+\s*[:.]\s*/, "");
}

export default function RecipeView({ recipe }: { recipe: Recipe }) {
  const { slug } = recipe;
  const { done } = useKitchen(slug);
  const root = useRef<HTMLElement>(null);
  const [cooking, setCooking] = useState(false);
  const [cookStep, setCookStep] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [announce, setAnnounce] = useState("");
  const [flash, setFlash] = useState<{ step: number; n: number } | null>(null);

  const steps = useMemo<FlatStep[]>(() => {
    let i = 0;
    return recipe.steps.flatMap((g, gi) =>
      g.items.map((s) => ({ index: i++, group: gi, groupTitle: cleanGroupTitle(g.title), text: s.text, minutes: s.minutes })),
    );
  }, [recipe.steps]);
  const timerCount = steps.filter((s) => s.minutes).length;
  const progress = steps.length ? done.length / steps.length : 0;

  /* ---------- cooking view open/close (?cook=1) ---------- */
  const openCooking = useCallback(
    (at?: number) => {
      setCookStep(at ?? Math.max(0, steps.findIndex((s) => !done.includes(s.index))));
      setCooking(true);
      history.replaceState(history.state, "", `${location.pathname}?cook=1`);
    },
    [steps, done],
  );
  const closeCooking = useCallback(() => {
    setCooking(false);
    history.replaceState(history.state, "", location.pathname);
  }, []);

  useEffect(() => {
    if (new URLSearchParams(location.search).get("cook") !== "1") return;
    const id = requestAnimationFrame(() => {
      setCookStep(0);
      setCooking(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  /* ---------- timer finished: sound + vibration + flash + aria-live (+ notification if hidden) ---------- */
  useEffect(
    () =>
      onTimerFinish((s, i) => {
        if (s !== slug) return;
        playChime();
        vibrate();
        setAnnounce(`הטיימר של שלב ${i + 1} הסתיים`);
        setFlash({ step: i, n: Date.now() });
        notifyIfHidden("הטיימר הסתיים!", `שלב ${i + 1} · ${recipe.title}`);
      }),
    [slug, recipe.title],
  );

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  /* ---------- share ---------- */
  const share = async () => {
    const url = `${location.origin}${location.pathname}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: recipe.title, text: recipe.description ?? recipe.title, url });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setToast("הקישור הועתק");
    } catch {
      setToast(url);
    }
  };

  const jumpTo = (i: number) => {
    if (cooking) {
      setCookStep(i);
      return;
    }
    const el = document.getElementById(`step-${i + 1}`);
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "center", behavior: smooth ? "smooth" : "auto" });
  };

  const meta = [
    ["הכנה", recipe.prepTime],
    ["בישול", recipe.cookTime],
    ["סה״כ", recipe.totalTime],
  ].filter((t): t is [string, string] => Boolean(t[1]));
  const servings = formatServings(recipe.servings);

  return (
    <article ref={root} className="pb-32">
      {/* ---------- Hero: title block (start) beside the plate (end) ---------- */}
      <header data-hero="" className="relative z-10">
        <div className="mx-auto max-w-[1312px] px-5 md:px-10">
          <Link
            href="/"
            transitionTypes={["nav-back"]}
            className="no-print -ms-2 inline-flex min-h-11 items-center gap-2 rounded-[4px] px-2 text-muted hover:text-cobalt"
          >
            <IconArrowStart className="size-5" />
            כל המתכונים
          </Link>
          <div className="grid items-end gap-x-12 gap-y-10 pt-4 pb-12 md:grid-cols-12 md:pt-6">
            <div className="md:col-span-7">
              {recipe.tags.length > 0 && (
                <p data-reveal="" className="font-medium text-olive">
                  {recipe.tags.join(" · ")}
                </p>
              )}
              <h1
                data-reveal=""
                data-split=""
                className="mt-3 font-serif text-[clamp(2.6rem,5.6vw,5.1rem)] leading-[1.06] font-[750] tracking-[-0.01em] text-cobalt"
              >
                {recipe.title}
              </h1>
              {recipe.description && (
                <p data-reveal="" className="measure mt-5 text-lg leading-relaxed md:text-xl">
                  {recipe.description}
                </p>
              )}
              <dl data-reveal="" className="mt-7 flex flex-wrap gap-x-7 gap-y-3 border-y border-cobalt/30 py-4">
                {meta.map(([label, value]) => (
                  <div key={label} className="flex items-center gap-2">
                    <IconClock className="size-5 text-cobalt" />
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
                {servings && (
                  <div className="flex items-center gap-2">
                    <IconPlate className="size-5 text-cobalt" />
                    <dt className="text-muted">מנות</dt>
                    <dd className="font-semibold">{servings.replace(/ מנות$/, "")}</dd>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <IconSteps className="size-5 text-cobalt" />
                  <dt className="sr-only">שלבים</dt>
                  <dd className="font-semibold">
                    {steps.length} שלבים
                    {timerCount > 0 && (
                      <span className="font-normal text-muted"> · {countLabel(timerCount, "טיימר אחד", "טיימרים")}</span>
                    )}
                  </dd>
                </div>
              </dl>
              <div data-reveal="" className="no-print mt-7 flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary min-h-14 px-7 text-lg" onClick={() => openCooking()}>
                  <IconPan className="size-6" />
                  מתחילים לבשל
                </button>
                <button type="button" className="btn btn-secondary min-h-14 px-6 text-lg" onClick={share}>
                  <IconShare className="size-5" />
                  שיתוף
                </button>
              </div>
            </div>

            <div data-hero-plate="" className="relative -mb-[168px] flex flex-col items-center md:col-span-5">
              <Plate
                image={recipe.image}
                alt={recipe.title}
                caption={recipe.image ? undefined : placeholderCaption(slug, recipe.title)}
                size="clamp(270px, 36vw, 480px)"
                sizes="(min-width: 768px) 480px, 80vw"
                priority
                intro
                progress={progress}
                showTrack
                vtName={`plate-${slug}`}
              />
              <p className="tnum mt-5 h-5 text-sm text-muted" aria-live="polite">
                {done.length > 0 ? `${done.length} מתוך ${steps.length} שלבים בוצעו` : "השוליים של הצלחת מתמלאים עם כל שלב שבוצע"}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- Paper band: ingredients (5) · method (7) ---------- */}
      <div className="relative bg-paper">
        <div className="ceramic-rule" aria-hidden="true" />
        <div className="mx-auto grid max-w-[1312px] gap-x-16 gap-y-14 px-5 pt-32 pb-16 md:grid-cols-12 md:px-10 md:pt-36">
          <section aria-labelledby="ing-title" className="md:col-span-5">
            <div className="relative md:sticky md:top-6 md:max-h-[calc(100svh-3rem)] md:overflow-y-auto md:pe-8">
              <h2 id="ing-title" className="font-serif text-4xl font-bold text-cobalt">
                מצרכים
              </h2>
              <div className="mt-2">
                <Ingredients slug={slug} groups={recipe.ingredients} />
              </div>
            </div>
          </section>

          <section aria-labelledby="method-title" data-method="" className="relative md:col-span-7">
            <span aria-hidden="true" className="absolute inset-y-0 -start-8 hidden w-px bg-line md:block">
              <span
                className="absolute inset-0 origin-top bg-cobalt transition-transform duration-300 ease-out"
                style={{ transform: `scaleY(${progress})` }}
              />
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="method-title" className="font-serif text-4xl font-bold text-cobalt">
                אופן ההכנה
              </h2>
              {done.length > 0 && (
                <button type="button" onClick={() => kitchen.clearDone(slug)} className="btn btn-quiet text-sm">
                  ניקוי סימוני שלבים
                </button>
              )}
            </div>

            <div className="mt-6 space-y-12">
              {recipe.steps.map((g, gi) => (
                <div key={gi}>
                  {g.title && (
                    <h3 className="mb-1 font-serif text-2xl font-semibold text-ink">{cleanGroupTitle(g.title)}</h3>
                  )}
                  <ol>
                    {steps
                      .filter((s) => s.group === gi)
                      .map((s) => {
                        const isDone = done.includes(s.index);
                        return (
                          <li
                            key={`${s.index}-${flash?.step === s.index ? flash.n : 0}`}
                            id={`step-${s.index + 1}`}
                            data-step=""
                            className={`relative grid scroll-mt-24 grid-cols-[3.5rem_minmax(0,1fr)] gap-x-5 border-t border-line py-7 md:grid-cols-[4rem_minmax(0,1fr)] ${
                              flash?.step === s.index ? "step-flash" : ""
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`tnum grid size-14 place-items-center rounded-full font-serif text-2xl font-bold transition-colors md:size-16 ${
                                isDone ? "bg-cobalt text-paper" : "text-cobalt shadow-[inset_0_0_0_1.5px_var(--cobalt)]"
                              }`}
                            >
                              {isDone ? <IconCheck className="size-7" /> : s.index + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="sr-only">שלב {s.index + 1}</p>
                              <p className={`measure text-[1.125rem] leading-[1.75] ${isDone ? "text-muted" : "text-ink"}`}>{s.text}</p>
                              <div className="no-print mt-4 flex flex-wrap items-center gap-3">
                                {s.minutes ? <TimerControl slug={slug} step={s.index} minutes={s.minutes} /> : null}
                                <button
                                  type="button"
                                  aria-pressed={isDone}
                                  onClick={() => kitchen.toggleDone(slug, s.index)}
                                  className={`btn min-h-12 px-3.5 text-base font-medium ${
                                    isDone ? "text-cobalt" : "text-muted hover:text-cobalt"
                                  }`}
                                >
                                  <IconCheck className="size-5" />
                                  {isDone ? "בוצע" : "סיימתי"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openCooking(s.index)}
                                  className="btn btn-quiet text-base"
                                  aria-label={`בישול מהשלב ${s.index + 1}, מסך מלא`}
                                >
                                  מסך מלא
                                </button>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                  </ol>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ---------- Notes + source ---------- */}
        <div className="mx-auto grid max-w-[1312px] gap-x-16 gap-y-10 px-5 pb-16 md:grid-cols-12 md:px-10">
          {recipe.notes && recipe.notes.length > 0 && (
            <section aria-labelledby="notes-title" className="md:col-span-7 md:col-start-6">
              <div className="ceramic-rule mb-8" aria-hidden="true" />
              <h2 id="notes-title" className="font-serif text-3xl font-bold text-cobalt">
                טיפים והערות
              </h2>
              <ul className="mt-5 space-y-4">
                {recipe.notes.map((n, i) => (
                  <li key={i} className="measure flex gap-4 text-[1.0625rem] leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.7em] size-2 shrink-0 rotate-45 bg-olive" />
                    {n}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <footer className="text-sm text-muted md:col-span-7 md:col-start-6">
            <div className="border-t border-line pt-5">
              {recipe.source && (
                <p>
                  מקור:{" "}
                  {isUrl(recipe.source) ? (
                    <a href={recipe.source} target="_blank" rel="noopener noreferrer" className="ink-link">
                      {new URL(recipe.source).hostname.replace(/^www\./, "")}
                    </a>
                  ) : (
                    recipe.source
                  )}
                </p>
              )}
              <p>{recipe.image ? `צילום: ${recipe.imageCredit ?? "AI"}` : "תמונה: בהכנה (תיווצר בבינה מלאכותית)"}</p>
              <p>נוסף ב-{formatDate(recipe.addedOn)}</p>
            </div>
          </footer>
        </div>
      </div>

      {!cooking && <TimerDock slug={slug} onJump={jumpTo} />}

      {cooking && (
        <CookingView
          slug={slug}
          title={recipe.title}
          steps={steps}
          ingredients={recipe.ingredients}
          step={cookStep}
          setStep={setCookStep}
          onClose={closeCooking}
        />
      )}

      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4">
        {toast && (
          <p className="slide-up-in rounded-[4px] bg-ink px-5 py-3 font-medium text-paper shadow-lg">{toast}</p>
        )}
      </div>
      <p className="sr-only" aria-live="assertive" role="alert">
        {announce}
      </p>
    </article>
  );
}
