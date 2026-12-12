"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/Logo";
import { IconArrowEnd, IconArrowStart, IconCheck, IconClose, IconList } from "@/components/Icons";
import { kitchen, useKitchen } from "@/lib/kitchen";
import type { Group } from "@/lib/recipes";
import Ingredients from "./Ingredients";
import TimerControl from "./TimerControl";
import TimerDock from "./TimerDock";
import type { FlatStep } from "./RecipeView";

type WakeState = "on" | "off" | "unsupported";

/** One step per screen: huge type, the step's timer front and centre, screen kept awake. */
export default function CookingView({
  slug,
  title,
  steps,
  ingredients,
  step,
  setStep,
  onClose,
}: {
  slug: string;
  title: string;
  steps: FlatStep[];
  ingredients: Group[];
  step: number;
  setStep: (n: number) => void;
  onClose: () => void;
}) {
  const { done } = useKitchen(slug);
  const [drawer, setDrawer] = useState(false);
  const [wake, setWake] = useState<WakeState>("off");
  const heading = useRef<HTMLHeadingElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [dir, setDir] = useState(1);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const s = steps[step];
  const last = step === steps.length - 1;

  const go = (n: number) => {
    if (n < 0 || n >= steps.length) return;
    setDir(n > step ? 1 : -1);
    setStep(n);
  };

  // Lock page scroll, focus the dialog, restore on exit.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    heading.current?.focus();
    return () => {
      document.documentElement.style.overflow = overflow;
      prev?.focus?.();
    };
  }, []);

  // Screen Wake Lock while open; re-acquired when the tab becomes visible again.
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;
    const acquire = async () => {
      if (!("wakeLock" in navigator)) {
        setWake("unsupported");
        return;
      }
      try {
        lock = await navigator.wakeLock.request("screen");
        if (cancelled) {
          void lock.release();
          return;
        }
        setWake("on");
        lock.addEventListener("release", () => !cancelled && setWake("off"));
      } catch {
        setWake("off");
      }
    };
    const onVis = () => {
      if (document.visibilityState === "visible") void acquire();
    };
    void acquire();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVis);
      void lock?.release();
    };
  }, []);

  // Keys: in RTL the next step lies to the left.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (drawer) setDrawer(false);
        else onClose();
        return;
      }
      if ((e.target as HTMLElement)?.closest?.("input, textarea")) return;
      if (e.key === "ArrowLeft") go(step + 1);
      if (e.key === "ArrowRight") go(step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    // RTL: swiping to the right brings in the next (left-hand) step.
    go(dx > 0 ? step + 1 : step - 1);
  };

  const isDone = done.includes(step);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cook-title"
      className="fixed inset-0 z-50 flex flex-col bg-paper"
     
    >
      {/* Top bar */}
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <LogoMark className="hidden size-8 shrink-0 sm:block" />
            <div className="min-w-0">
              <h2 id="cook-title" ref={heading} tabIndex={-1} className="tnum text-lg font-semibold whitespace-nowrap text-ink outline-none">
                שלב {step + 1} מתוך {steps.length}
              </h2>
              <p className="truncate text-sm text-muted">{title}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="btn btn-secondary min-h-12 px-3.5"
              onClick={() => setDrawer(true)}
              aria-expanded={drawer}
              aria-controls="cook-ingredients"
            >
              <IconList className="size-5" />
              מצרכים
            </button>
            <button type="button" className="btn btn-primary min-h-12 px-3.5" onClick={onClose}>
              <IconClose className="size-5" />
              סיום
            </button>
          </div>
        </div>
        {/* Step progress: one segment per step */}
        <ol className="mx-auto flex max-w-5xl gap-1 px-4 pb-3 md:px-8" aria-label="התקדמות">
          {steps.map((st) => (
            <li key={st.index} className="flex-1">
              <button
                type="button"
                onClick={() => go(st.index)}
                className="flex h-6 w-full items-center"
                aria-label={`שלב ${st.index + 1}${done.includes(st.index) ? ", הושלם" : ""}`}
                aria-current={st.index === step ? "step" : undefined}
              >
                <span
                  className={`h-1.5 w-full rounded-full ${
                    st.index === step ? "bg-pomegranate" : done.includes(st.index) ? "bg-cobalt" : "bg-line"
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* The step */}
      <div className="flex-1 overflow-y-auto" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div
          ref={body}
          key={step}
          style={{ "--dir": dir } as React.CSSProperties}
          className="step-in mx-auto flex min-h-full max-w-4xl flex-col px-5 py-6 md:px-8 md:py-12"
        >
          <div className="flex items-baseline gap-4">
            <p className="tnum font-serif text-[clamp(2.75rem,9vw,5.5rem)] leading-none font-bold text-cobalt" aria-hidden="true">
              {String(step + 1).padStart(2, "0")}
            </p>
            {s.groupTitle && <p className="font-medium text-olive">{s.groupTitle}</p>}
          </div>
          <p className="mt-4 text-[clamp(1.3rem,3.4vw,2.1rem)] leading-[1.55] font-medium text-ink md:mt-6">{s.text}</p>

          <div className="mt-6 flex flex-col items-center gap-4 md:mt-10 md:gap-6">
            {s.minutes ? <TimerControl key={step} slug={slug} step={step} minutes={s.minutes} large /> : null}
            <button
              type="button"
              aria-pressed={isDone}
              onClick={() => kitchen.toggleDone(slug, step)}
              className={`btn min-h-12 ${isDone ? "bg-cobalt text-paper" : "btn-secondary"}`}
            >
              <IconCheck className="size-5" />
              {isDone ? "השלב בוצע" : "סיימתי את השלב"}
            </button>
          </div>

          <div className="mt-auto pt-8">
            <TimerDock slug={slug} onJump={go} exclude={step} inline />
            {wake === "on" && <p className="mt-2 text-center text-sm text-muted">המסך יישאר דלוק בזמן הבישול</p>}
          </div>
        </div>
      </div>

      {/* Prev / next */}
      <nav aria-label="ניווט בין שלבים" className="border-t border-line bg-paper pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-4xl gap-3 px-4 py-3 md:px-8">
          <button
            type="button"
            className="btn btn-secondary min-h-14 flex-1 text-lg disabled:opacity-40"
            onClick={() => go(step - 1)}
            disabled={step === 0}
          >
            <IconArrowStart className="size-5" />
            הקודם
          </button>
          {last ? (
            <button type="button" className="btn btn-primary min-h-14 flex-[1.4] text-lg" onClick={onClose}>
              סיום
              <IconCheck className="size-5" />
            </button>
          ) : (
            <button type="button" className="btn btn-primary min-h-14 flex-[1.4] text-lg" onClick={() => go(step + 1)}>
              הבא
              <IconArrowEnd className="size-5" />
            </button>
          )}
        </div>
      </nav>

      {/* Ingredients drawer */}
      {drawer && (
        <div className="fixed inset-0 z-10 flex" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-ink/40"
            aria-label="סגירת המצרכים"
            onClick={() => setDrawer(false)}
            tabIndex={-1}
          />
          <aside
            id="cook-ingredients"
            aria-label="מצרכים"
            className="slide-up-in relative ms-0 me-auto flex h-full w-[min(440px,92vw)] flex-col bg-paper shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <h3 className="font-serif text-2xl font-bold text-cobalt">מצרכים</h3>
              <button
                type="button"
                autoFocus
                className="grid size-12 place-items-center rounded-[4px] hover:bg-sand"
                onClick={() => setDrawer(false)}
                aria-label="סגירה"
              >
                <IconClose className="size-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <Ingredients slug={slug} groups={ingredients} idPrefix="cook-ing" />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
