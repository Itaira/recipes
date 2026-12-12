"use client";

import { IconCheck, IconClock, IconPause, IconPlay, IconReset } from "@/components/Icons";
import { askNotificationOnce, unlockAudio } from "@/lib/alerts";
import { formatClock, formatMinutes } from "@/lib/format";
import { kitchen, remainingMs, useKitchen, useNow, type TimerState } from "@/lib/kitchen";

/** Ring that draws clockwise as time passes; pulses twice when done. */
export function TimerRing({
  t,
  rem,
  size,
  stroke = 4,
  children,
  className,
}: {
  t: TimerState;
  rem: number;
  size: number;
  stroke?: number;
  children?: React.ReactNode;
  /** Overrides the rendered size (the SVG scales); `size` stays the drawing grid. */
  className?: string;
}) {
  const r = (size - stroke) / 2 - 1;
  const C = 2 * Math.PI * r;
  const p = t.status === "done" ? 1 : t.durationMs ? 1 - rem / t.durationMs : 0;
  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center ${className ?? ""}`}
      style={className ? undefined : { width: size, height: size }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        className={`timer-ring absolute inset-0 ${t.status === "done" ? "timer-done-pulse" : ""}`}
      >
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill={t.status === "done" ? "var(--pomegranate)" : "none"}
          stroke="var(--pomegranate)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - p)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      {t.status === "done" ? <IconCheck className="relative size-[45%] text-white" /> : children}
    </span>
  );
}

export function useTimer(slug: string, step: number) {
  const { timers } = useKitchen(slug);
  const t = timers[step];
  const now = useNow(t?.status === "running");
  return { t, rem: t ? remainingMs(t, now) : 0 };
}

export function startTimer(slug: string, step: number, minutes: number) {
  unlockAudio();
  askNotificationOnce();
  kitchen.start(slug, step, minutes);
}

/** Timer for one step: chip when idle, ring + countdown + controls once started. */
export default function TimerControl({
  slug,
  step,
  minutes,
  large = false,
}: {
  slug: string;
  step: number;
  minutes: number;
  large?: boolean;
}) {
  const { t, rem } = useTimer(slug, step);
  const label = `שלב ${step + 1}`;

  if (!t) {
    return (
      <button
        type="button"
        onClick={() => startTimer(slug, step, minutes)}
        className={
          large
            ? "btn btn-timer min-h-16 px-8 text-xl"
            : "btn min-h-12 px-4 text-base text-pomegranate shadow-[inset_0_0_0_1.5px_var(--pomegranate)] hover:bg-pomegranate hover:text-white"
        }
        aria-label={`${formatMinutes(minutes)} התחלה, טיימר ל${label}`}
      >
        <IconClock className={large ? "size-7" : "size-5"} />
        <span className="tnum">{formatMinutes(minutes)}</span>
        <span aria-hidden="true">·</span>
        <span>התחלה</span>
      </button>
    );
  }

  const status = t.status === "running" ? "רץ" : t.status === "paused" ? "מושהה" : "הסתיים";
  const btn = large ? "btn min-h-14 px-6 text-lg" : "btn min-h-12 px-3.5 text-base";

  return (
    <div
      role="group"
      aria-label={`טיימר ${label}, ${status}`}
      className={`flex flex-wrap items-center ${large ? "flex-col gap-4 md:gap-6" : "gap-3"}`}
    >
      {large ? (
        <TimerRing t={t} rem={rem} size={232} stroke={8} className="size-[176px] md:size-[232px]">
          <span className="flex flex-col items-center">
            <span className="tnum font-serif text-[2.6rem] leading-none font-semibold text-ink md:text-[3.6rem]" dir="ltr">
              {formatClock(rem)}
            </span>
            <span className="mt-2 text-sm text-muted">{t.status === "paused" ? "מושהה" : formatMinutes(minutes)}</span>
          </span>
        </TimerRing>
      ) : (
        <span className="flex items-center gap-3">
          <TimerRing t={t} rem={rem} size={44} />
          {t.status === "done" ? (
            <span className="font-semibold text-pomegranate">הטיימר הסתיים!</span>
          ) : (
            <span className="tnum min-w-[4.5ch] text-[1.4rem] font-semibold text-ink" dir="ltr">
              {formatClock(rem)}
            </span>
          )}
        </span>
      )}
      {large && t.status === "done" && <p className="text-xl font-semibold text-pomegranate">הטיימר הסתיים!</p>}
      <span className="flex items-center gap-2">
        {t.status === "running" && (
          <button type="button" className={`${btn} btn-timer`} onClick={() => kitchen.pause(slug, step)}>
            <IconPause className="size-5" />
            השהיה
          </button>
        )}
        {t.status === "paused" && (
          <button type="button" className={`${btn} btn-timer`} onClick={() => kitchen.resume(slug, step)}>
            <IconPlay className="size-5" />
            המשך
          </button>
        )}
        <button
          type="button"
          className={`${btn} btn-secondary`}
          onClick={() => kitchen.reset(slug, step)}
          aria-label={`איפוס טיימר ${label}`}
        >
          <IconReset className="size-5" />
          איפוס
        </button>
      </span>
    </div>
  );
}
