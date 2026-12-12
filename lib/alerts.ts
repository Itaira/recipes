"use client";

/** Timer alerts: a generated ceramic "ding" (Web Audio), vibration and an optional local notification. */

let ctx: AudioContext | null = null;

/** Call from a user gesture (timer start) so the chime may play later. */
export function unlockAudio() {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx ??= new AC();
    if (ctx.state === "suspended") void ctx.resume();
  } catch {
    /* no audio: visual + aria-live alerts still fire */
  }
}

export function playChime() {
  if (!ctx) unlockAudio();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.02;
  // Two struck tones, repeated twice: bright, short, not alarming.
  const notes = [
    [1046.5, 0],
    [1568, 0.16],
    [1046.5, 0.9],
    [1568, 1.06],
  ] as const;
  for (const [freq, at] of notes) {
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    overtone.type = "sine";
    osc.frequency.value = freq;
    overtone.frequency.value = freq * 2.76;
    const g2 = ctx.createGain();
    g2.gain.value = 0.18;
    overtone.connect(g2).connect(gain);
    osc.connect(gain).connect(ctx.destination);
    const s = t0 + at;
    gain.gain.setValueAtTime(0.0001, s);
    gain.gain.exponentialRampToValueAtTime(0.32, s + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, s + 1.1);
    osc.start(s);
    overtone.start(s);
    osc.stop(s + 1.2);
    overtone.stop(s + 1.2);
  }
}

export function vibrate() {
  try {
    navigator.vibrate?.([220, 120, 220, 120, 400]);
  } catch {
    /* unsupported */
  }
}

/** Asked only when the first timer starts (docs/compliance.md). Works fully if denied. */
export function askNotificationOnce() {
  try {
    if ("Notification" in window && Notification.permission === "default") void Notification.requestPermission();
  } catch {
    /* unsupported */
  }
}

export function notifyIfHidden(title: string, body: string) {
  try {
    if (document.hidden && "Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body, icon: "/icon.svg", tag: body });
    }
  } catch {
    /* unsupported */
  }
}
