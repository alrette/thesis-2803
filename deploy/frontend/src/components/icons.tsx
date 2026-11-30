import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 16, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconChevron = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 4l4 4-4 4" />
  </Svg>
);

export const IconSend = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" />
  </Svg>
);

export const IconPlay = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 3.5v9l7-4.5z" fill="currentColor" stroke="none" />
  </Svg>
);

export const IconCopy = (p: IconProps) => (
  <Svg {...p}>
    <rect x="5.5" y="5.5" width="7.5" height="7.5" />
    <path d="M3 10.5V3h7.5" />
  </Svg>
);

export const IconCheck = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 8.5l3.2 3L13 4.5" />
  </Svg>
);

export const IconEdit = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10.5 3l2.5 2.5L6 12.5H3.5V10z" />
  </Svg>
);

export const IconClose = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 4l8 8M12 4l-8 8" />
  </Svg>
);

export const IconMenu = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
  </Svg>
);

/* Three linked boxes: the ERD view. */
export const IconDiagram = (p: IconProps) => (
  <Svg {...p}>
    <rect x="1.5" y="2" width="5" height="4" />
    <rect x="9.5" y="2" width="5" height="4" />
    <rect x="5.5" y="10" width="5" height="4" />
    <path d="M6.5 4h3M4 6v2.5h4V10M12 6v2.5H8" />
  </Svg>
);

export const IconSun = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="8" cy="8" r="2.75" />
    <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" />
  </Svg>
);

export const IconMoon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M13 9.5A5.5 5.5 0 016.5 3a5.5 5.5 0 106.5 6.5z" />
  </Svg>
);

export const IconPlus = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 3v10M3 8h10" />
  </Svg>
);

export const IconHistory = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.5 8a5.5 5.5 0 105.5-5.5A5.5 5.5 0 003.6 4.7" />
    <path d="M2.8 2.5v2.6h2.6M8 5v3.2l2.2 1.4" />
  </Svg>
);

export const IconHelp = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="8" cy="8" r="6" />
    <path d="M6.3 6.4a1.8 1.8 0 113 1.4c-.8.5-1.3.9-1.3 1.7" />
    <path d="M8 11.3v.4" />
  </Svg>
);

/* Google Forms mark in its brand colors, so respondents recognize where the questionnaire opens. */
export const IconGoogleForms = ({ size = 16, ...rest }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...rest}>
    <path d="M4.5 1h5L13 4.5v9a1.5 1.5 0 01-1.5 1.5h-7A1.5 1.5 0 013 13.5v-11A1.5 1.5 0 014.5 1z" fill="#673AB7" />
    <path d="M9.5 1v2.5a1 1 0 001 1H13z" fill="#B39DDB" />
    <g fill="#fff">
      <circle cx="5.8" cy="8" r="0.65" />
      <circle cx="5.8" cy="10.2" r="0.65" />
      <circle cx="5.8" cy="12.4" r="0.65" />
      <rect x="7.2" y="7.5" width="3.8" height="1" />
      <rect x="7.2" y="9.7" width="3.8" height="1" />
      <rect x="7.2" y="11.9" width="3.8" height="1" />
    </g>
  </svg>
);
