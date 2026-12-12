/**
 * "recipes" in Fraunces (soft, 600). The dot of the "i" is the mark: a cobalt ring with a
 * pomegranate quarter, a timer at 15 minutes and a plate seen from above.
 *
 * Geometry is in font units (font-size 100). The dotless "ı" is set on its own, centred on
 * WORDMARK.stemX, so the mark (or the hero plate) can sit exactly above the stem.
 */
export const WORDMARK = {
  width: 300,
  height: 108,
  baseline: 82,
  /** "rec" ends here (text-anchor end). */
  recEnd: 132.6,
  /** Centre of the "ı" stem. */
  stemX: 145.5,
  /** "pes" starts here. */
  pesStart: 158.4,
  /** Top of the x-height, measured from the top of the viewBox. */
  xTop: 38,
} as const;

export function MarkGlyph({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const stroke = r * 0.36;
  const inner = r - stroke / 2 - r * 0.12;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r - stroke / 2} fill="var(--paper)" stroke="var(--cobalt)" strokeWidth={stroke} />
      <path
        d={`M${cx} ${cy}V${cy - inner}A${inner} ${inner} 0 0 1 ${cx + inner} ${cy}Z`}
        fill="var(--pomegranate)"
      />
    </g>
  );
}

export function Logo({ className, withDot = true }: { className?: string; withDot?: boolean }) {
  const W = WORDMARK;
  return (
    <svg
      viewBox={`0 0 ${W.width} ${W.height}`}
      className={className}
      role="img"
      aria-label="Recipes"
      direction="ltr"
      style={{ direction: "ltr", overflow: "visible" }}
    >
      <g className="wordmark-text" fontSize={100}>
        <text x={W.recEnd} y={W.baseline} textAnchor="end">
          rec
        </text>
        <text x={W.stemX} y={W.baseline} textAnchor="middle">
          ı
        </text>
        <text x={W.pesStart} y={W.baseline} textAnchor="start">
          pes
        </text>
      </g>
      {withDot && <MarkGlyph cx={W.stemX} cy={W.xTop - 18.5} r={12.5} />}
    </svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <MarkGlyph cx={20} cy={20} r={18} />
    </svg>
  );
}
