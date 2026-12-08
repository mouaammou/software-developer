import type { ReactNode, SVGProps } from "react";

/**
 * Small line illustrations for the founders section. One drawing style:
 * 48px grid, 1.75 stroke, round caps, ink lines with one red (problem) or
 * green (fix) accent, so they read as a set rather than stock icons.
 */
function Icon({ children, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

const red = "var(--danger)";
const green = "var(--accent)";

/** a sign-in form caught in a loop */
export function LoginLoopIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <rect x="13" y="12" width="22" height="24" rx="4" />
      <path d="M18 20h12M18 25h12" />
      <rect x="18" y="29" width="12" height="3.5" rx="1.75" fill={red} stroke="none" opacity="0.85" />
      <path d="M8 24a16 16 0 0 1 27-11.6" stroke={red} />
      <path d="M36 8v5h-5" stroke={red} />
      <path d="M40 24a16 16 0 0 1-27 11.6" stroke={red} />
      <path d="M12 40v-5h5" stroke={red} />
    </Icon>
  );
}

/** a database with its lock open */
export function ExposedDataIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <ellipse cx="20" cy="13" rx="11" ry="4" />
      <path d="M9 13v20c0 2.2 4.9 4 11 4M31 13v8" />
      <path d="M9 23c0 2.2 4.9 4 11 4" />
      <rect x="27" y="27" width="14" height="11" rx="2.5" fill={red} fillOpacity="0.12" stroke={red} />
      <path d="M30 27v-3.5a4 4 0 0 1 7.6-1.7" stroke={red} />
      <circle cx="34" cy="32.5" r="1.4" fill={red} stroke="none" />
    </Icon>
  );
}

/** a paid card that still unlocks "Free" */
export function PaymentIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <rect x="6" y="12" width="28" height="19" rx="3.5" />
      <path d="M6 18h28M11 25h7" />
      <rect x="24" y="27" width="18" height="10" rx="5" fill={red} fillOpacity="0.12" stroke={red} />
      <text
        x="33"
        y="34.2"
        textAnchor="middle"
        fontSize="6.2"
        fontWeight="700"
        fill={red}
        stroke="none"
        fontFamily="ui-sans-serif, system-ui"
      >
        FREE
      </text>
    </Icon>
  );
}

/** a browser window showing a 500 */
export function DeployIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <rect x="6" y="9" width="36" height="30" rx="4" />
      <path d="M6 16h36" />
      <circle cx="11" cy="12.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="12.5" r="0.9" fill="currentColor" stroke="none" />
      <text
        x="24"
        y="32"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill={red}
        stroke="none"
        fontFamily="ui-sans-serif, system-ui"
      >
        500
      </text>
    </Icon>
  );
}

/** a key that doesn't fit its lock */
export function OAuthIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <circle cx="14" cy="24" r="6" />
      <path d="M20 24h10M26 24v4M30 24v3" />
      <rect x="33" y="17" width="9" height="14" rx="2" />
      <path d="M37.5 21.5v5" />
      <path d="M29 15l4 4M33 15l-4 4" stroke={red} />
    </Icon>
  );
}

/** an error that never makes it to the log */
export function SilentIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <rect x="6" y="10" width="36" height="28" rx="4" />
      <path d="M12 18l4 3-4 3M19 24h8" />
      <path d="M12 31h20" strokeDasharray="2 3" opacity="0.5" />
      <circle cx="35" cy="20" r="5.5" fill={red} fillOpacity="0.12" stroke={red} />
      <path d="M35 17.5v3M35 23v0.01" stroke={red} />
    </Icon>
  );
}

/* —————— the fix —————— */

/** magnifier over a ranked report */
export function AuditIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <rect x="8" y="6" width="24" height="32" rx="3.5" />
      <path d="M13 14h4M13 20h4M13 26h4" />
      <path d="M20 14h7M20 20h7M20 26h5" />
      <circle cx="13" cy="14" r="1.3" fill={red} stroke="none" />
      <circle cx="13" cy="20" r="1.3" fill="var(--warn)" stroke="none" />
      <circle cx="30" cy="31" r="7" fill="var(--bg-elevated)" stroke={green} />
      <path d="M35 36l5 5" stroke={green} strokeWidth={2.4} />
    </Icon>
  );
}

/** a shield with a check: fixed and secured */
export function FixIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <path d="M24 6l14 5v10c0 9-6 16.5-14 20-8-3.5-14-11-14-20V11z" fill={green} fillOpacity="0.1" stroke={green} />
      <path d="M17.5 24l4.5 4.5 8.5-9" stroke={green} strokeWidth={2.2} />
    </Icon>
  );
}

/** a calendar that keeps going */
export function RetainerIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <rect x="7" y="10" width="34" height="30" rx="4" />
      <path d="M7 18h34M15 6v7M33 6v7" />
      <path d="M17 29.5a7 7 0 1 0 2-5" stroke={green} />
      <path d="M19 21v4h-4" stroke={green} />
    </Icon>
  );
}
