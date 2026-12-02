import { SITE } from "@/data/site";

type LogoProps = {
  /** lebar kira-kira dalam px */
  width?: number;
  className?: string;
};

/** Monogram + wordmark digambar dengan teks, tidak butuh file gambar. */
export function Logo({ width = 180, className = "" }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-[0.5em] leading-none font-extrabold tracking-tight text-txt ${className}`}
      style={{ fontSize: width / 12 }}
      role="img"
      aria-label={SITE.name}
    >
      <span className="flex h-[2em] w-[2em] items-center justify-center rounded-[0.6em] bg-lime text-[1em] text-bg">
        O
      </span>
      <span aria-hidden="true">
        Optimatis<span className="text-mint">teknologi</span>
      </span>
    </span>
  );
}
