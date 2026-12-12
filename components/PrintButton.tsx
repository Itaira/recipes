"use client";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="text-muted hover:text-accent">
      הדפסה
    </button>
  );
}
