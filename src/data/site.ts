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
  { label: "Home", href: "/" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Isi Ulang", href: "/pulsa" },
  { label: "FAQ", href: "/#faq" },
  { label: "Lacak Pesanan", href: "/cek" },
] as const;


/** Kontak hanya tampil kalau sudah diisi; tidak ada data karangan. */
export const CONTACTS: { label: string; href: string }[] = [
  ...(SITE.waNumber ? [{ label: "WhatsApp CS", href: `https://wa.me/${SITE.waNumber}` }] : []),
  ...(SITE.email ? [{ label: SITE.email as string, href: `mailto:${SITE.email}` }] : []),
];
