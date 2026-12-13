"use client";

import { useEffect } from "react";

/**
 * The user asked for no zoom at all. iOS ignores `user-scalable=no` in the viewport tag, so this also cancels
 * Safari's pinch gestures and any two-finger touch move. One-finger scrolling, taps and swipes are untouched.
 */
export default function NoZoom() {
  useEffect(() => {
    const stop = (e: Event) => e.preventDefault();
    const stopMultiTouch = (e: TouchEvent) => {
      if (e.touches.length > 1) e.preventDefault();
    };
    document.addEventListener("gesturestart", stop, { passive: false });
    document.addEventListener("gesturechange", stop, { passive: false });
    document.addEventListener("gestureend", stop, { passive: false });
    document.addEventListener("touchmove", stopMultiTouch, { passive: false });
    return () => {
      document.removeEventListener("gesturestart", stop);
      document.removeEventListener("gesturechange", stop);
      document.removeEventListener("gestureend", stop);
      document.removeEventListener("touchmove", stopMultiTouch);
    };
  }, []);
  return null;
}
