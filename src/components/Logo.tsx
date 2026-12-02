import { SITE } from "@/data/site";

type LogoProps = {
  /** lebar kira-kira dalam px */
  width?: number;
  className?: string;
  /** untuk latar gelap */
  inverted?: boolean;
};

/** Monogram + wordmark digambar dengan teks, tidak butuh file gambar. */
export function Logo({ width = 180, className = "", inverted = false }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-[0.5em] leading-none font-extrabold tracking-tight ${inverted ? "text-white" : "text-txt"} ${className}`}
      style={{ fontSize: width / 12 }}
      role="img"
      aria-label={SITE.name}
    >
      <span className="flex h-[2em] w-[2em] items-center justify-center rounded-[0.6em] bg-lime text-[1em] text-white ring-1 ring-white/20">
        O
      </span>
      <span aria-hidden="true">
        Optimatis<span className={inverted ? "text-[#5eead4]" : "text-mint"}>teknologi</span>
      </span>
    </span>
  );
}
