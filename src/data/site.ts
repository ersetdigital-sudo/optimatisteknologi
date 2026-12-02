export const SITE = {
  name: "Optimatisteknologi",
  tagline: "Bayar & Isi Ulang Digital",
  description:
    "Pulsa, paket data, token PLN, e-wallet, top up game, dan iuran BPJS. Tanpa daftar, bayar pakai QRIS.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://optimatisteknologi.com",
  locale: "id_ID",
  /** kosong = tautan CS disembunyikan */
  waNumber: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  email: "",
  address: "",
} as const;

export const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Isi Ulang", href: "/#isi" },
  { label: "FAQ", href: "/#faq" },
] as const;

