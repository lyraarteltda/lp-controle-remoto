import type { SVGProps } from "react";

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type P = SVGProps<SVGSVGElement>;

export const PhoneTrigger = (p: P) => (
  <svg {...base} {...p}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
    <path d="M10 5.5h4" />
    <path d="m9.5 13 2 2 3.5-4" />
  </svg>
);

export const MoonClock = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.3 6.3 0 0 0 10.5 10.5Z" />
    <path d="M14.5 9v2l1.4 1" />
  </svg>
);

export const BellAlert = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 8a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" />
    <path d="M10.5 18a1.6 1.6 0 0 0 3 0" />
  </svg>
);

export const Devices = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="4.5" width="13" height="9" rx="1.5" />
    <path d="M2.5 17h10" />
    <rect x="15.5" y="9.5" width="6" height="11" rx="1.5" />
    <path d="M18 12.5h1" />
  </svg>
);

export const Parallel = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="14" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="3" y="13.5" width="7" height="7" rx="1.5" />
    <rect x="14" y="13.5" width="7" height="7" rx="1.5" />
  </svg>
);

export const Webhook = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 9.5a3 3 0 1 1 4.2 2.8L11 16.5" />
    <path d="M15 12.5a3 3 0 1 1-2 5.3H8.2" />
    <path d="M8.5 12.2A3 3 0 1 1 6 17.8" />
    <circle cx="6" cy="18" r="0.6" fill="currentColor" stroke="none" />
    <circle cx="15.4" cy="9.4" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

export const Bolt = (p: P) => (
  <svg {...base} {...p}>
    <path d="M13 2.5 4.5 13.5H11l-.8 8L19 10h-6.6l.6-7.5Z" />
  </svg>
);

export const Terminal = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="4" width="19" height="16" rx="2" />
    <path d="m6.5 9.5 2.5 2.5L6.5 14.5" />
    <path d="M12 14.5h5" />
  </svg>
);

export const Clock = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const Shield = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 2.5 5 5v6c0 4.5 3 8 7 10.5 4-2.5 7-6 7-10.5V5l-7-2.5Z" />
    <path d="m9 12 2 2 4-4.5" />
  </svg>
);

export const InfinityIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 9.5a3.2 3.2 0 1 0 0 5c2.3 0 3-2.5 5-2.5s2.7 2.5 5 2.5a3.2 3.2 0 1 0 0-5c-2.3 0-3 2.5-5 2.5S9.3 9.5 7 9.5Z" />
  </svg>
);

export const Wand = (p: P) => (
  <svg {...base} {...p}>
    <path d="m5 19 9-9" />
    <path d="m14.5 5.5 1 1" />
    <path d="m12.5 4 .6 1.6L14.7 6l-1.6.6-.6 1.6-.6-1.6L10.3 6l1.6-.4.6-1.6Z" />
    <path d="m18 9 .5 1.3 1.3.5-1.3.5L18 12.6l-.5-1.3-1.3-.5 1.3-.5L18 9Z" />
  </svg>
);

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4.5 12h15" />
    <path d="m13 5.5 6.5 6.5L13 18.5" />
  </svg>
);

export const ArrowDown = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 4.5v15" />
    <path d="m5.5 13 6.5 6.5 6.5-6.5" />
  </svg>
);

export const Check = (p: P) => (
  <svg {...base} {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

export const XMark = (p: P) => (
  <svg {...base} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const Github = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 19c-4 1.3-4-2-5.5-2.5M15 21v-3.3a2.9 2.9 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.5 1.3a12 12 0 0 0-6.3 0C10.5 1.8 9.5 2.1 9.5 2.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 8 8.5c0 4.6 2.8 5.7 5.5 6a2.9 2.9 0 0 0-.8 2.2V21" />
  </svg>
);

export const ExternalLink = (p: P) => (
  <svg {...base} {...p}>
    <path d="M14 4.5h5.5V10" />
    <path d="M19 5 11 13" />
    <path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
  </svg>
);
