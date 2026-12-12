/** Custom 1.5px line icons, drawn for this site (no icon set, no emoji). */
type P = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const IconClock = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2M10 3h4" />
  </svg>
);

/** A plate seen from above: servings. */
export const IconPlate = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5" />
  </svg>
);

/** Numbered list: steps. */
export const IconSteps = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M10 6h10M10 12h10M10 18h10" />
    <circle cx="5" cy="6" r="1.2" />
    <circle cx="5" cy="12" r="1.2" />
    <circle cx="5" cy="18" r="1.2" />
  </svg>
);

/** Ring with a quarter: timers (echoes the logo mark). */
export const IconTimer = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 12V6.5A5.5 5.5 0 0 1 17.5 12z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconSearch = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5 20 20" />
  </svg>
);

export const IconShare = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 3v12M7.5 7.5 12 3l4.5 4.5" />
    <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
  </svg>
);

/** Pan on a flame: start cooking. */
export const IconPan = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M3 10h13v1a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" />
    <path d="M16 11h5" />
    <path d="M9.5 20c-1.2-.8-1.2-2 0-2.8M12.5 20c-1.2-.8-1.2-2 0-2.8" />
  </svg>
);

export const IconCheck = ({ className }: P) => (
  <svg {...base} className={className} strokeWidth={2.2}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconPlay = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
  </svg>
);

export const IconPause = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M8.5 5.5v13M15.5 5.5v13" strokeWidth={2.4} />
  </svg>
);

export const IconReset = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4" />
    <path d="M4 4v4.5h4.5" />
  </svg>
);

export const IconClose = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

/** Arrow pointing to the inline-start side (right in RTL). */
export const IconArrowStart = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Arrow pointing to the inline-end side (left in RTL). */
export const IconArrowEnd = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const IconList = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4 6h16M4 12h16M4 18h10" />
  </svg>
);

/** Two stacked cards: the large tile view. */
export const IconTiles = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="4" y="4" width="16" height="7" rx="1" />
    <rect x="4" y="13" width="16" height="7" rx="1" />
  </svg>
);

/** Small plates beside lines: the compact list view. */
export const IconRows = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="17.5" cy="6" r="2.5" />
    <circle cx="17.5" cy="12" r="2.5" />
    <circle cx="17.5" cy="18" r="2.5" />
    <path d="M4 6h9M4 12h9M4 18h9" />
  </svg>
);

/** Three sliders: filters. */
export const IconFilter = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4 7h10M18 7h2M4 17h4M12 17h8M4 12h3M11 12h9" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="10" cy="17" r="2" />
    <circle cx="9" cy="12" r="2" />
  </svg>
);
