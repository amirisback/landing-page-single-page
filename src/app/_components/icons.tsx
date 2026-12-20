import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function CoffeeDropLogo(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect
        width="32"
        height="32"
        rx="9"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M16 6.5C16 6.5 23 14.2 23 19.2C23 23.1 19.9 26 16 26C12.1 26 9 23.1 9 19.2C9 14.2 16 6.5 16 6.5Z"
        fill="currentColor"
      />
      <path
        d="M13.5 19.2C13.5 20.8 14.6 22.1 16.2 22.3"
        stroke="var(--background)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 10.5L8.2 14.2L15.8 6.2" />
    </svg>
  );
}

export function XMarkIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5.5 5.5L14.5 14.5M14.5 5.5L5.5 14.5" />
    </svg>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3L4.5 6.2V11.8C4.5 16.6 7.7 20.4 12 21.8C16.3 20.4 19.5 16.6 19.5 11.8V6.2L12 3Z" />
      <path d="M9 12.2L11.2 14.4L15.4 9.8" />
    </svg>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 6.5H14.5V16.5H3V6.5Z" />
      <path d="M14.5 9.5H18.5L21 12.5V16.5H14.5V9.5Z" />
      <circle cx="7.5" cy="17.5" r="2" />
      <circle cx="17.5" cy="17.5" r="2" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12L15 13.8" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M10 1.9L12.45 6.86L17.92 7.66L13.96 11.52L14.9 16.97L10 14.39L5.1 16.97L6.04 11.52L2.08 7.66L7.55 6.86L10 1.9Z" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5.5 7.5L10 12L14.5 7.5" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.2 11.7C20.2 16.2 16.5 19.9 12 19.9C10.6 19.9 9.2 19.5 8 18.8L4 20L5.2 16.2C4.4 14.9 3.9 13.4 3.9 11.7C3.9 7.2 7.5 3.5 12 3.5C16.5 3.5 20.2 7.2 20.2 11.7Z" />
      <path d="M9.4 9.2C9.2 9.2 8.8 9.4 8.7 9.9C8.5 10.6 8.9 11.9 10.1 13.1C11.3 14.3 12.6 14.7 13.3 14.5C13.8 14.4 14.1 14 14.2 13.7L14.5 13.1C14.6 12.9 14.5 12.6 14.3 12.5L13.2 12C13 11.9 12.7 12 12.6 12.2L12.2 12.6C11.6 12.3 10.9 11.6 10.6 11L11 10.6C11.2 10.4 11.2 10.1 11.1 9.9L10.6 8.9C10.5 8.7 10.2 8.6 10 8.7L9.4 9.2Z" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="7" y="7" width="9.5" height="9.5" rx="2" />
      <path d="M13 7V5C13 4.2 12.3 3.5 11.5 3.5H5C4.2 3.5 3.5 4.2 3.5 5V11.5C3.5 12.3 4.2 13 5 13H7" />
    </svg>
  );
}

export function BadgeCheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M10 2.5L12.2 4.1L14.9 4.3L15.7 6.9L17.5 9L16.7 11.6L17.5 14.2L15.1 15.6L14.1 18L11.5 17.5L9.5 18.8L7.5 17.5L4.9 18L3.9 15.6L1.5 14.2L2.3 11.6L1.5 9L3.3 6.9L4.1 4.3L6.8 4.1L10 2.5Z" />
      <path d="M7.2 10.4L9.1 12.3L13 8.2" />
    </svg>
  );
}

export function PackageIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" />
      <path d="M12 12L20 7.5M12 12V21M12 12L4 7.5" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5" />
    </svg>
  );
}
