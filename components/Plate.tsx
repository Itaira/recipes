import Image from "next/image";
import { ViewTransition, type CSSProperties } from "react";
import { PLATE_FOCUS } from "@/lib/format";

const LEAVES = 20;

/** Hand-painted rim: cobalt almond leaves, olive dots, two cobalt lines. viewBox 0 0 200 200. */
function PlateBody() {
  const motifs = [];
  for (let i = 0; i < LEAVES; i++) {
    const a = (360 / LEAVES) * i;
    motifs.push(
      <g key={i} transform={`rotate(${a} 100 100)`}>
        <path d="M100 7.6c3.4 3.2 3.4 9.2 0 12.6c-3.4-3.4-3.4-9.4 0-12.6z" fill="var(--cobalt)" />
        <circle cx="100" cy="23.4" r="1.1" fill="var(--cobalt)" />
        <g transform={`rotate(${180 / LEAVES} 100 100)`}>
          <circle cx="100" cy="14" r="2" fill="var(--olive)" />
          <circle cx="100" cy="8.8" r="0.9" fill="var(--cobalt)" />
          <circle cx="100" cy="19.4" r="0.9" fill="var(--cobalt)" />
        </g>
      </g>,
    );
  }
  return (
    <svg className="plate-body" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="99.4" fill="var(--paper)" />
      <circle cx="100" cy="100" r="97.2" fill="none" stroke="var(--cobalt)" strokeWidth="1.3" />
      <circle cx="100" cy="100" r="95.4" fill="none" stroke="var(--cobalt)" strokeWidth="0.4" />
      {motifs}
      <circle cx="100" cy="100" r="74.6" fill="none" stroke="var(--cobalt)" strokeWidth="0.9" />
    </svg>
  );
}

export type PlateProps = {
  image?: string;
  alt: string;
  /** Shown instead of a photo: an art-directed placeholder caption. */
  caption?: string;
  /** CSS length for the plate diameter. */
  size: string;
  sizes: string;
  priority?: boolean;
  /** 0..1 → pomegranate arc on the cobalt rim. undefined → no ring. */
  progress?: number;
  /** Always show the thin cobalt rim track (recipe hero). */
  showTrack?: boolean;
  /** Shared-element name for the card → hero morph. */
  vtName?: string;
  className?: string;
  intro?: boolean;
  /** Show "תמונה בהכנה" under the caption (placeholders waiting for a photo). */
  pendingLabel?: boolean;
};

export default function Plate({
  image,
  alt,
  caption,
  size,
  sizes,
  priority,
  progress,
  showTrack,
  vtName,
  className,
  intro,
  pendingLabel = true,
}: PlateProps) {
  const focus = image ? PLATE_FOCUS[image] : undefined;
  const R = 52;
  const C = 2 * Math.PI * R;
  const p = Math.min(1, Math.max(0, progress ?? 0));
  const ring = showTrack || p > 0;

  const disc = (
    <div className="plate-disc" data-plate-intro={intro ? "" : undefined}>
      <div className="plate-rot" data-plate-rot="">
        <div className="plate-turn">
          <PlateBody />
          <div className="plate-well">
            {image ? (
              <Image
                src={`/images/${image}`}
                alt={alt}
                fill
                priority={priority}
                sizes={sizes}
                style={focus ? { transform: `scale(${focus.scale})`, transformOrigin: focus.origin } : undefined}
              />
            ) : (
              <div className="plate-placeholder" role="img" aria-label={pendingLabel ? `${alt} (תמונה בהכנה)` : alt} />
            )}
          </div>
        </div>
      </div>
      {!image && caption && (
        <div className="plate-caption font-serif" aria-hidden="true">
          {caption.split(" · ").map((part, i) => (
            <span key={i} className={i === 0 ? "text-[1.15em] font-semibold text-cobalt" : ""}>
              {part}
            </span>
          ))}
          {pendingLabel && <small className="font-sans">תמונה בהכנה</small>}
        </div>
      )}
      <div className="plate-glaze" aria-hidden="true" />
    </div>
  );

  return (
    <div className={`plate ${className ?? ""}`} style={{ "--plate": size } as CSSProperties}>
      {vtName ? (
        <ViewTransition name={vtName} share="morph" default="none">
          {disc}
        </ViewTransition>
      ) : (
        disc
      )}
      {ring && (
        <svg className="plate-ring" viewBox="0 0 109 109" aria-hidden="true">
          <circle cx="54.5" cy="54.5" r={R} fill="none" stroke="var(--cobalt)" strokeWidth="0.5" />
          <circle
            className="arc"
            cx="54.5"
            cy="54.5"
            r={R}
            fill="none"
            stroke="var(--pomegranate)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - p)}
            transform="rotate(-90 54.5 54.5)"
            opacity={p > 0 ? 1 : 0}
          />
        </svg>
      )}
    </div>
  );
}
