"use client";

import { IconPause, IconPlay, IconReset } from "@/components/Icons";
import { formatClock } from "@/lib/format";
import { kitchen, remainingMs, useKitchen, useNow } from "@/lib/kitchen";
import { TimerRing } from "./TimerControl";

/**
 * Every started timer of this recipe, so none gets lost while you scroll or move between steps.
 * Rendered as an overlay (fixed) in the page, and inline inside the cooking view.
 */
export default function TimerDock({
  slug,
  onJump,
  exclude,
  inline = false,
}: {
  slug: string;
  onJump: (step: number) => void;
  exclude?: number;
  inline?: boolean;
}) {
  const { timers } = useKitchen(slug);
  const entries = Object.entries(timers)
    .map(([k, t]) => [Number(k), t] as const)
    .filter(([k]) => k !== exclude)
    .sort((a, b) => a[0] - b[0]);
  const now = useNow(entries.some(([, t]) => t.status === "running"));

  if (entries.length === 0) return null;

  const list = (
    <ul className="flex gap-2 overflow-x-auto p-2 [scrollbar-width:thin]" aria-label="טיימרים">
      {entries.map(([step, t]) => {
        const rem = remainingMs(t, now);
        const done = t.status === "done";
        return (
          <li
            key={step}
            className={`flex shrink-0 items-center gap-1 rounded-[4px] ps-1 ${done ? "bg-pomegranate text-white" : "bg-sand"}`}
          >
            <button
              type="button"
              onClick={() => onJump(step)}
              className="flex min-h-12 items-center gap-2.5 rounded-[4px] px-2"
              aria-label={`מעבר לשלב ${step + 1}: ${done ? "הטיימר הסתיים" : formatClock(rem)}`}
            >
              <TimerRing t={t} rem={rem} size={34} stroke={3.5} />
              <span className="flex flex-col items-start leading-tight">
                <span className={`text-xs ${done ? "text-white/90" : "text-muted"}`}>שלב {step + 1}</span>
                <span className="tnum text-lg font-semibold" dir="ltr">
                  {done ? "הסתיים!" : formatClock(rem)}
                </span>
              </span>
            </button>
            {t.status === "running" && (
              <button
                type="button"
                onClick={() => kitchen.pause(slug, step)}
                className="grid size-11 place-items-center rounded-[4px] text-pomegranate hover:bg-paper"
                aria-label={`השהיה, שלב ${step + 1}`}
              >
                <IconPause className="size-5" />
              </button>
            )}
            {t.status === "paused" && (
              <button
                type="button"
                onClick={() => kitchen.resume(slug, step)}
                className="grid size-11 place-items-center rounded-[4px] text-pomegranate hover:bg-paper"
                aria-label={`המשך, שלב ${step + 1}`}
              >
                <IconPlay className="size-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => kitchen.reset(slug, step)}
              className={`grid size-11 place-items-center rounded-[4px] ${done ? "hover:bg-white/15" : "text-muted hover:bg-paper"}`}
              aria-label={`איפוס, שלב ${step + 1}`}
            >
              <IconReset className="size-5" />
            </button>
          </li>
        );
      })}
    </ul>
  );

  if (inline) return list;

  return (
    <div className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <section
        aria-label="טיימרים פעילים"
        className="slide-up-in pointer-events-auto max-w-full rounded-[4px] border-t-2 border-pomegranate bg-paper shadow-[0_18px_40px_-12px_rgba(35,32,28,0.35)]"
      >
        {list}
      </section>
    </div>
  );
}
