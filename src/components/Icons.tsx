import type { SVGProps } from 'react';
import { resolveHref } from '../config/routes';

const PEVLEN_EMBLEM_UPPER_PATH =
  'M130.19 4.0L311.0 3.72L320.0 4.7L326.86 7.0L333.69 11.0L338.0 15.26L341.25 20.0L344.49 31.0L343.46 44.0L340.36 53.0L335.38 63.0L326.0 75.19L318.0 82.12L311.0 86.12L304.0 89.24L296.0 91.29L62.0 91.72L60.97 91.0L61.38 90.0L85.65 39.0L90.77 30.0L99.0 20.4L107.0 13.68L119.0 7.1Z';

const PEVLEN_EMBLEM_LOWER_PATH =
  'M181.52 109.0L182.97 109.0L181.18 114.0L146.42 186.0L139.11 198.0L127.83 210.0L109.0 221.16L11.0 259.14L5.0 261.35L3.35 261.0L46.75 171.0L51.62 164.0L57.3 158.0L69.0 149.71L83.0 142.79L142.0 121.77Z';

const PEVLEN_WORDMARK_PATH =
  'M450.87 64.0L520.0 64.0L533.0 65.54L542.0 68.46L551.0 73.8L558.39 83.0L561.49 93.0L561.5 100.0L560.25 105.0L556.5 112.0L549.0 119.33L541.0 123.39L534.0 125.41L525.0 126.56L471.42 127.0L470.76 128.0L470.8 164.0L469.0 165.27L451.0 165.29L449.62 164.0L449.63 65.0Z M471.15 82.0L472.0 81.33L526.0 81.49L532.0 83.43L536.6 87.0L539.48 92.0L540.25 97.0L539.1 101.0L536.0 105.4L532.0 108.17L525.0 110.24L472.0 110.55L471.11 109.0Z M627.98 64.0L728.03 64.0L728.65 73.0L728.0 81.19L650.0 81.32L649.24 82.0L649.19 103.0L650.0 104.64L718.0 104.54L718.66 106.0L718.0 121.12L650.0 121.36L649.26 122.0L649.19 143.0L650.0 147.47L728.0 147.5L728.62 149.0L728.1 165.0L628.0 165.0L627.33 164.0L627.27 65.0Z M787.49 64.0L809.0 64.0L810.74 65.0L853.91 144.0L855.0 144.3L900.0 64.14L921.0 63.93L922.27 65.0L866.51 164.0L865.0 165.2L854.0 165.24L844.0 165.06L842.78 164.0L786.67 65.0Z M981.93 64.0L1001.0 63.83L1002.51 65.0L1002.78 147.0L1076.0 147.46L1076.8 152.0L1076.16 165.0L981.73 165.0L981.02 164.0L981.07 65.0Z M1140.59 64.0L1238.0 63.86L1239.0 64.45L1239.31 80.0L1238.0 81.35L1161.0 81.77L1160.84 103.0L1162.0 104.57L1229.0 104.58L1229.58 112.0L1229.5 120.0L1228.0 121.36L1162.0 121.31L1161.06 122.0L1161.03 146.0L1162.0 147.39L1239.0 147.48L1240.27 148.0L1240.43 149.0L1240.0 164.64L1140.0 164.92L1139.63 65.0Z M1314.5 64.0L1333.0 64.4L1415.0 137.94L1415.64 137.0L1415.62 65.0L1417.0 63.9L1436.04 64.0L1436.7 65.0L1436.77 85.0L1436.33 165.0L1416.0 165.25L1414.0 164.33L1332.0 90.66L1331.26 96.0L1331.18 164.0L1330.0 165.1L1311.0 164.88L1310.28 164.0L1310.21 65.0L1311.0 64.22Z';

/**
 * Approved Two-Part PEVLEN Silver Emblem (vectorized directly from supplied artwork).
 */
export function PevlenMark({
  size = 28,
  ...props
}: SVGProps<SVGSVGElement> & { size?: number }) {
  const width = Math.round(size * (348 / 265));
  return (
    <svg
      width={width}
      height={size}
      viewBox="0 0 348 265"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path d={PEVLEN_EMBLEM_UPPER_PATH} fill="currentColor" />
      <path d={PEVLEN_EMBLEM_LOWER_PATH} fill="currentColor" fillOpacity="0.9" />
    </svg>
  );
}

/**
 * Approved Full Horizontal PEVLEN Lockup (Two-Part P Emblem + Wide-Tracked PEVLEN Wordmark).
 * Renders cleanly in silver-white on dark backgrounds and deep black on light backgrounds.
 */
export function PevlenLockupSvg({
  height = 22,
  ...props
}: SVGProps<SVGSVGElement> & { height?: number }) {
  const width = Math.round(height * (1441 / 265));
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 1441 265"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path d={PEVLEN_EMBLEM_UPPER_PATH} fill="currentColor" />
      <path d={PEVLEN_EMBLEM_LOWER_PATH} fill="currentColor" fillOpacity="0.92" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d={PEVLEN_WORDMARK_PATH}
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Official Kestlo Android Application Icon (from Kestlo's ic_launcher_background & ic_launcher_foreground).
 */
export function KestloMark({
  size = 40,
  ...props
}: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 108 108"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect width="108" height="108" rx="24" fill="#0F3D3E" />
      <rect
        x="1"
        y="1"
        width="106"
        height="106"
        rx="23"
        stroke="#34CBB8"
        strokeOpacity="0.28"
        strokeWidth="2"
      />
      <path
        d="M36 26H60L74 40V82C74 84.2 72.2 86 70 86H36C33.8 86 32 84.2 32 82V30C32 27.8 33.8 26 36 26Z"
        fill="#FFFFFF"
      />
      <path d="M60 26V40H74L60 26Z" fill="#D9EFEF" />
      <path d="M42 52H66V56H42V52ZM42 61H66V65H42V61ZM42 70H58V74H42V70Z" fill="#0F3D3E" />
    </svg>
  );
}

/**
 * Official ReproPack Emblem using the authentic supplied ReproPack icon artwork.
 */
export function ReproPackMark({
  size = 40,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src={resolveHref('/products/repropack-logo.png')}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={className}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: `${Math.round(size * 0.24)}px`,
        objectFit: 'cover',
        display: 'block',
        flexShrink: 0,
      }}
    />
  );
}

/* Unified 1.75px-stroke UI Icons (currentColor, aria-hidden by default) */

export function IconArrowRight({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 12H19M19 12L13 6M19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconArrowUpRight({ size = 15, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7 17L17 7M17 7H8.5M17 7V15.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconArrowLeft({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M19 12H5M5 12L11 6M5 12L11 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconMenu({ size = 18, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7.5H20M4 12H20M4 16.5H20"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconClose({ size = 18, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconCheck({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 12.5L9.5 17L19 7.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconShield({ size = 17, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3.25L19 6.25V11.75C19 16.35 15.95 20.1 12 21.25C8.05 20.1 5 16.35 5 11.75V6.25L12 3.25Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.25 12.25L11.1 14.1L15 10.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconCopy({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="9"
        y="9"
        width="11"
        height="11"
        rx="2.25"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M6 15H5.25A2.25 2.25 0 0 1 3 12.75V5.25A2.25 2.25 0 0 1 5.25 3H12.75A2.25 2.25 0 0 1 15 5.25V6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconMail({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="3.25"
        y="5.25"
        width="17.5"
        height="13.5"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M4 7L12 12.5L20 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconAlert({ size = 15, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.75" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 8V12.75M12 16H12.01"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconDownload({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 4.25V14.75M12 14.75L7.75 10.5M12 14.75L16.25 10.5M4.75 18.75H19.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
