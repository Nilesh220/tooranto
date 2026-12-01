import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Two-tone line icons: a currentColor stroke with a soft orange fill, matching the app. */
function Base({ size = 24, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

const tint = { fill: "var(--orange-500)", fillOpacity: 0.3, stroke: "none" } as const;

export const BikeIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="5.5" cy="16.5" r="3.2" {...tint} />
    <circle cx="18.5" cy="16.5" r="3.2" {...tint} />
    <circle cx="5.5" cy="16.5" r="3.2" />
    <circle cx="18.5" cy="16.5" r="3.2" />
    <path d="M5.5 16.5 9 10.5h5.5l4 6" />
    <path d="M13.2 6.5h2.6l2.7 10" />
    <path d="M7.5 10.5h4" />
  </Base>
);

export const AutoIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3.5 16V9.8A3.8 3.8 0 0 1 7.3 6h6.9l5.3 5.6V16z" {...tint} />
    <path d="M3.5 16V9.8A3.8 3.8 0 0 1 7.3 6h6.9l5.3 5.6V16H3.5z" />
    <path d="M9.5 6v5.6h10" />
    <path d="M3.5 11.6h6" />
    <circle cx="7" cy="17" r="2" fill="var(--surface, #fff)" />
    <circle cx="17" cy="17" r="2" fill="var(--surface, #fff)" />
  </Base>
);

export const CabIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3.5 16.5v-3.3l2.2-5A2 2 0 0 1 7.5 7h9a2 2 0 0 1 1.8 1.2l2.2 5v3.3z" {...tint} />
    <path d="M3.5 16.5v-3.3l2.2-5A2 2 0 0 1 7.5 7h9a2 2 0 0 1 1.8 1.2l2.2 5v3.3z" />
    <path d="M3.5 13.2h17" />
    <path d="M10 4.5h4" />
    <circle cx="7.5" cy="17" r="1.8" fill="var(--surface, #fff)" />
    <circle cx="16.5" cy="17" r="1.8" fill="var(--surface, #fff)" />
  </Base>
);

export const ParcelIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3.6 7.4 12 3l8.4 4.4v9.2L12 21l-8.4-4.4z" {...tint} />
    <path d="M3.6 7.4 12 3l8.4 4.4v9.2L12 21l-8.4-4.4z" />
    <path d="M3.6 7.4 12 11.8l8.4-4.4M12 11.8V21" />
    <path d="M7.8 5.2l8.4 4.4" />
  </Base>
);

export const PlaneIcon = (p: IconProps) => (
  <Base {...p}>
    <path
      d="M10.4 3.4c.4-.9 1.8-.9 2.2 0 .3.6.4 1.4.4 2.2v4.2l7.4 4.4v2.2l-7.4-2.2v4l2.2 1.6v1.8L12 20.6l-3.2 1v-1.8L11 18.2v-4l-7.4 2.2v-2.2L11 9.8V5.6c0-.8.1-1.6.4-2.2z"
      {...tint}
    />
    <path d="M10.4 3.4c.4-.9 1.8-.9 2.2 0 .3.6.4 1.4.4 2.2v4.2l7.4 4.4v2.2l-7.4-2.2v4l2.2 1.6v1.8L12 20.6l-3.2 1v-1.8L11 18.2v-4l-7.4 2.2v-2.2L11 9.8V5.6c0-.8.1-1.6.4-2.2z" />
  </Base>
);

export const WomenCaptainIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="11" cy="8" r="4" {...tint} />
    <path d="M4 20.6c.4-4 3.3-6.8 7-6.8s6.6 2.8 7 6.8z" {...tint} />
    <circle cx="11" cy="8" r="4" />
    <path d="M4 20.6c.4-4 3.3-6.8 7-6.8s6.6 2.8 7 6.8" />
    <path d="M7.4 6.9c1.6.2 3.3-.4 4.6-1.7 1 1.1 2.1 1.7 3.2 1.7" />
    <path d="M21 4.6a3 3 0 0 1-3.8 3.8A3 3 0 1 0 21 4.6z" />
  </Base>
);

export const ShieldIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3 4.5 6v5.6c0 4.6 3.2 8.3 7.5 9.4 4.3-1.1 7.5-4.8 7.5-9.4V6z" {...tint} />
    <path d="M12 3 4.5 6v5.6c0 4.6 3.2 8.3 7.5 9.4 4.3-1.1 7.5-4.8 7.5-9.4V6z" />
    <path d="m8.8 12 2.2 2.2 4.4-4.6" />
  </Base>
);

export const SosIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.6" {...tint} />
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 7.6v5" />
    <path d="M12 16.2h.01" />
  </Base>
);

export const KeyIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3.2" y="6.4" width="17.6" height="11.2" rx="3" {...tint} />
    <rect x="3.2" y="6.4" width="17.6" height="11.2" rx="3" />
    <path d="M7.4 12h.01M10.5 12h.01M13.6 12h.01M16.7 12h.01" strokeWidth={2.4} />
  </Base>
);

export const PinIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 21.2s-6.8-5.6-6.8-11a6.8 6.8 0 0 1 13.6 0c0 5.4-6.8 11-6.8 11z" {...tint} />
    <path d="M12 21.2s-6.8-5.6-6.8-11a6.8 6.8 0 0 1 13.6 0c0 5.4-6.8 11-6.8 11z" />
    <circle cx="12" cy="10.2" r="2.6" />
  </Base>
);

export const RupeeIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.6" {...tint} />
    <circle cx="12" cy="12" r="8.6" />
    <path d="M9 8h6M9 10.6h6M9.6 8c3.6 0 3.6 5.2 0 5.2H9l4.6 3.6" />
  </Base>
);

export const GiftIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="4.4" y="11.6" width="15.2" height="9" rx="2" {...tint} />
    <rect x="3.2" y="7.6" width="17.6" height="4" rx="1.4" />
    <path d="M4.4 11.6v7a2 2 0 0 0 2 2h11.2a2 2 0 0 0 2-2v-7M12 7.6v13M12 7.6S10.6 3.4 8.2 4.2c-2 .7-.6 3.4 3.8 3.4zM12 7.6s1.4-4.2 3.8-3.4c2 .7.6 3.4-3.8 3.4z" />
  </Base>
);

export const SteeringIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.6" {...tint} />
    <circle cx="12" cy="12" r="8.6" />
    <circle cx="12" cy="12" r="2.4" />
    <path d="M3.6 10.6 9.6 12M20.4 10.6 14.4 12M12 14.4V20.5" />
  </Base>
);

export const ArrowRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);

export const CheckIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Base>
);

export const DownloadIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14" />
  </Base>
);

export const MailIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.6" />
    <path d="m3.8 7 8.2 6 8.2-6" />
  </Base>
);

export const ArrowUpRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </Base>
);

export const PlusIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
);

export const CircleCheck = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.4" />
    <path d="m8.6 12.2 2.3 2.3 4.6-4.8" />
  </Base>
);
