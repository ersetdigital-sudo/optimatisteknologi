import { cn } from "../../lib/utils";

export function BrandMark({
  name,
  logoUrl,
  size = "md",
  className,
}: {
  name: string;
  logoUrl?: string | null;
  color?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  // Belum upload logo sendiri: pakai logo situs (app/icon.svg).
  return (
    <span className={cn("adm-brandmark", `adm-brandmark-${size}`, className)}>
      <img src={logoUrl || "/icon.svg"} alt={`Logo ${name}`} />
    </span>
  );
}
