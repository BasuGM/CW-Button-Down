export function Logo({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#111111" />
      <path
        d="M8.2 11.2h15.6L16 22.4 8.2 11.2z"
        fill="#ffffff"
      />
    </svg>
  );
}
