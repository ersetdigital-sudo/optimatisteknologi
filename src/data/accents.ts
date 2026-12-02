/** Warna per layanan. Semuanya cukup gelap untuk teks putih di atasnya. */
export const ACCENT: Record<string, string> = {
  pulsa: "#2563eb",
  "paket-data": "#7c3aed",
  ewallet: "#047857",
  game: "#be185d",
  pln: "#b45309",
  "token-pln": "#b45309",
  bpjs: "#0e7490",
};

/** Dipakai sebagai style supaya kelas seperti `bg-(--accent)` ikut warna layanan. */
export function accentStyle(key: string) {
  return { "--accent": ACCENT[key] ?? "#004643" } as React.CSSProperties;
}
