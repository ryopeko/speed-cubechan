const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "size-5",
} as const;

/** A stopwatch: a round face with a hand and a button on top. */
export function TimerIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="14" r="7" />
      <path d="M12 14v-3.5" />
      <path d="M10 3h4" />
      <path d="M12 3v4" />
      <path d="m18 7 1.5-1.5" />
    </svg>
  );
}

/** A person: a head and shoulders. */
export function PersonIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

/** A globe with lines of latitude and longitude. */
export function GlobeIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" />
    </svg>
  );
}
