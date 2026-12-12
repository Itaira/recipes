"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Per-recipe cooking state, kept on this device only (localStorage, timer data and ticks only,
 * no personal data; see docs/compliance.md):
 *   recipes:ticks:<slug>   ingredient ids ticked off
 *   recipes:steps:<slug>   step indexes marked done
 *   recipes:timers:<slug>  { [stepIndex]: { status, durationMs, endAt, remainingMs } }
 * Timers store the END timestamp, so a reload or navigation never loses a running timer.
 */

export type TimerStatus = "running" | "paused" | "done";
export type TimerState = {
  status: TimerStatus;
  durationMs: number;
  /** Epoch ms when a running timer ends. */
  endAt: number | null;
  /** Remaining ms while paused. */
  remainingMs: number;
};
export type Kitchen = {
  ticks: readonly string[];
  done: readonly number[];
  timers: Readonly<Record<string, TimerState>>;
};

const EMPTY: Kitchen = Object.freeze({ ticks: [], done: [], timers: {} });
const cache = new Map<string, Kitchen>();
const listeners = new Map<string, Set<() => void>>();
type FinishListener = (slug: string, step: number) => void;
const finishListeners = new Set<FinishListener>();

const k = (part: string, slug: string) => `recipes:${part}:${slug}`;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function load(slug: string): Kitchen {
  const ticks = read<string[]>(k("ticks", slug), []);
  const done = read<number[]>(k("steps", slug), []);
  const timers = read<Record<string, TimerState>>(k("timers", slug), {});
  return {
    ticks: Array.isArray(ticks) ? ticks : [],
    done: Array.isArray(done) ? done : [],
    timers: timers && typeof timers === "object" ? timers : {},
  };
}

function write(key: string, value: unknown, empty: boolean) {
  try {
    if (empty) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: state still works for this visit */
  }
}

function persist(slug: string, s: Kitchen) {
  write(k("ticks", slug), s.ticks, s.ticks.length === 0);
  write(k("steps", slug), s.done, s.done.length === 0);
  write(k("timers", slug), s.timers, Object.keys(s.timers).length === 0);
}

export function getKitchen(slug: string): Kitchen {
  if (typeof window === "undefined") return EMPTY;
  let s = cache.get(slug);
  if (!s) {
    s = load(slug);
    cache.set(slug, s);
    queueMicrotask(ensureWatcher);
  }
  return s;
}

function notify(slug: string) {
  listeners.get(slug)?.forEach((l) => l());
}

function update(slug: string, fn: (s: Kitchen) => Kitchen) {
  const next = fn(getKitchen(slug));
  cache.set(slug, next);
  persist(slug, next);
  notify(slug);
  ensureWatcher();
}

export function subscribeKitchen(slug: string, cb: () => void) {
  let set = listeners.get(slug);
  if (!set) listeners.set(slug, (set = new Set()));
  set.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key && e.key.endsWith(`:${slug}`) && e.key.startsWith("recipes:")) {
      cache.set(slug, load(slug));
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    set.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/* ---------- watcher: finishes timers even when no component is ticking ---------- */
let watcher: ReturnType<typeof setInterval> | null = null;

function anyRunning() {
  for (const s of cache.values()) for (const t of Object.values(s.timers)) if (t.status === "running") return true;
  return false;
}

function checkTimers() {
  const now = Date.now();
  for (const [slug, s] of cache) {
    const finished: number[] = [];
    for (const [step, t] of Object.entries(s.timers)) {
      if (t.status === "running" && t.endAt !== null && t.endAt <= now) finished.push(Number(step));
    }
    if (finished.length === 0) continue;
    update(slug, (cur) => {
      const timers = { ...cur.timers };
      for (const i of finished) timers[i] = { ...timers[i], status: "done", endAt: null, remainingMs: 0 };
      const done = [...new Set([...cur.done, ...finished])];
      return { ...cur, timers, done };
    });
    finished.forEach((i) => finishListeners.forEach((l) => l(slug, i)));
  }
  if (!anyRunning() && watcher) {
    clearInterval(watcher);
    watcher = null;
  }
}

function ensureWatcher() {
  if (watcher || !anyRunning()) return;
  watcher = setInterval(checkTimers, 250);
  checkTimers();
}

export function onTimerFinish(l: FinishListener) {
  finishListeners.add(l);
  return () => {
    finishListeners.delete(l);
  };
}

/* ---------- actions ---------- */
export const kitchen = {
  toggleTick(slug: string, id: string) {
    update(slug, (s) => ({
      ...s,
      ticks: s.ticks.includes(id) ? s.ticks.filter((t) => t !== id) : [...s.ticks, id],
    }));
  },
  clearTicks(slug: string) {
    update(slug, (s) => ({ ...s, ticks: [] }));
  },
  toggleDone(slug: string, step: number) {
    update(slug, (s) => ({
      ...s,
      done: s.done.includes(step) ? s.done.filter((d) => d !== step) : [...s.done, step],
    }));
  },
  clearDone(slug: string) {
    update(slug, (s) => ({ ...s, done: [] }));
  },
  start(slug: string, step: number, minutes: number) {
    const durationMs = Math.round(minutes * 60_000);
    update(slug, (s) => ({
      ...s,
      timers: { ...s.timers, [step]: { status: "running", durationMs, endAt: Date.now() + durationMs, remainingMs: durationMs } },
    }));
  },
  pause(slug: string, step: number) {
    update(slug, (s) => {
      const t = s.timers[step];
      if (!t || t.status !== "running" || t.endAt === null) return s;
      return {
        ...s,
        timers: { ...s.timers, [step]: { ...t, status: "paused", remainingMs: Math.max(0, t.endAt - Date.now()), endAt: null } },
      };
    });
  },
  resume(slug: string, step: number) {
    update(slug, (s) => {
      const t = s.timers[step];
      if (!t || t.status !== "paused") return s;
      return { ...s, timers: { ...s.timers, [step]: { ...t, status: "running", endAt: Date.now() + t.remainingMs } } };
    });
  },
  reset(slug: string, step: number) {
    update(slug, (s) => {
      const timers = { ...s.timers };
      delete timers[step];
      return { ...s, timers };
    });
  },
};

/* ---------- clock ---------- */
let now = 0;
const clockListeners = new Set<() => void>();
let clock: ReturnType<typeof setInterval> | null = null;

function subscribeClock(cb: () => void) {
  clockListeners.add(cb);
  if (!clock) {
    now = Date.now();
    clock = setInterval(() => {
      now = Date.now();
      clockListeners.forEach((l) => l());
    }, 250);
  }
  return () => {
    clockListeners.delete(cb);
    if (clockListeners.size === 0 && clock) {
      clearInterval(clock);
      clock = null;
    }
  };
}
const noopSubscribe = () => () => {};
function getNow() {
  if (now === 0) now = Date.now();
  return now;
}
const getServerNow = () => 0;

/* ---------- hooks ---------- */
export function useKitchen(slug: string): Kitchen {
  const subscribe = useCallback((cb: () => void) => subscribeKitchen(slug, cb), [slug]);
  const get = useCallback(() => getKitchen(slug), [slug]);
  return useSyncExternalStore(subscribe, get, () => EMPTY);
}

/** Current time, ticking every 250ms while `active`. 0 during SSR/hydration. */
export function useNow(active: boolean): number {
  return useSyncExternalStore(active ? subscribeClock : noopSubscribe, getNow, getServerNow);
}

export function remainingMs(t: TimerState, nowMs: number): number {
  if (t.status === "done") return 0;
  if (t.status === "paused") return t.remainingMs;
  return t.endAt === null ? t.remainingMs : Math.max(0, t.endAt - (nowMs || t.endAt - t.remainingMs));
}
