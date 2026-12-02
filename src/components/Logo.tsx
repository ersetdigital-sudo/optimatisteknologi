import { SITE } from "@/data/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-[21px] leading-none font-extrabold tracking-tight ${className}`}
      role="img"
      aria-label={SITE.name}
    >
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#111" />
        <path d="M25.5 12.5A9 9 0 1 0 27 18" fill="none" stroke="#ffd23f" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="27" cy="11" r="2.6" fill="#2dd4a0" />
      </svg>
      <span aria-hidden="true">
        Optimatis<i className="font-medium text-mint not-italic">teknologi</i>
      </span>
    </span>
  );
}
