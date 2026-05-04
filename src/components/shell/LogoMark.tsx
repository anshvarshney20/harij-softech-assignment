export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden
    >
      <circle cx="18" cy="18" r="16" fill="#F2F4F7" />
      <path
        d="M18 6 A12 12 0 0 1 30 18 L24 18 A6 6 0 0 0 18 12 Z"
        fill="#209494"
      />
      <path
        d="M30 18 A12 12 0 0 1 18 30 L18 24 A6 6 0 0 0 24 18 Z"
        fill="#E94E89"
      />
      <path
        d="M18 30 A12 12 0 0 1 6 18 L12 18 A6 6 0 0 0 18 24 Z"
        fill="#F59E0B"
      />
      <path
        d="M6 18 A12 12 0 0 1 18 6 L18 12 A6 6 0 0 0 12 18 Z"
        fill="#6366F1"
      />
    </svg>
  );
}
