interface BrandMarkProps {
  size?: number;
  className?: string;
  decorative?: boolean;
}

export function BrandMark({ size = 32, className, decorative = true }: BrandMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "BrandOS"}
      aria-hidden={decorative ? true : undefined}
    >
      <rect width="32" height="32" rx="8.5" fill="#7C3AED" />
      <path
        d="M1 10.5C1 5.701 4.701 2 9.5 2h13C23.799 2 25.6 4 25 7.5 19.2 5.9 10.4 5.5 1 11.2v-.7Z"
        fill="#FFFFFF"
        fillOpacity="0.12"
      />
      <path
        d="M10.2 8.6h6.9c2.9 0 4.8 1.55 4.8 3.85 0 1.85-1.2 3.05-3.2 3.45 2.65.4 4.2 1.95 4.2 4.15 0 2.85-2.15 4.45-5.55 4.45h-7.15"
        stroke="#FFFFFF"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="8.6" r="2.35" fill="#FFFFFF" />
      <circle cx="10.2" cy="16" r="2.35" fill="#FFFFFF" />
      <circle cx="10.2" cy="24.2" r="2.35" fill="#FFFFFF" />
    </svg>
  );
}
