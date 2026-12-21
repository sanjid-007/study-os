interface ProstutiMarkProps {
  className?: string;
}

/**
 * Monochrome Swiss-editorial Prostuti brand emblem ("P." architectural seal).
 * Adapts automatically to light and dark themes via CSS custom properties.
 */
export function ProstutiMark({ className = "h-6 w-6" }: ProstutiMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="0"
        y="0"
        width="32"
        height="32"
        rx="2.5"
        fill="var(--primary-bg)"
      />
      <path
        d="M8 6H22L24 8V16L22 18H14V14H20V10H12V26H8V6Z"
        fill="var(--primary-fg)"
      />
      <rect x="20" y="22" width="4" height="4" fill="var(--primary-fg)" />
    </svg>
  );
}
