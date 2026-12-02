import type { Service, ServiceCategory } from "@/types";

export const SERVICE_FILTERS: { key: "all" | ServiceCategory; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "isi", label: "Isi Ulang" },
  { key: "listrik", label: "Listrik" },
  { key: "tagihan", label: "BPJS" },
];

export const SERVICES: Service[] = [
  {
    slug: "pulsa",
    name: "Pulsa",
    description: "Mulai Rp 7.000",
    href: "/pulsa",
    category: "isi",
    accent: "#F0EDE5",
    icon: "phone",
    badge: "LARIS",
  },
  {
    slug: "paket-data",
    name: "Paket Data",
    description: "Mulai Rp 7.300",
    href: "/pulsa",
    category: "isi",
    accent: "#9FE0D0",
    icon: "wifi",
    badge: "LARIS",
  },
  {
    slug: "ewallet",
    name: "E-Wallet",
    description: "9 e-wallet · Mulai Rp 11.000",
    href: "/ewallet",
    category: "isi",
    accent: "#B8DCEA",
    icon: "wallet",
  },
  {
    slug: "game",
    name: "Top Up Game",
    description: "12 game · Mulai Rp 1.000",
    href: "/game",
    category: "isi",
    accent: "#F2C4D4",
    icon: "gamepad",
    badge: "LARIS",
  },
  {
    slug: "token-pln",
    name: "Token PLN",
    description: "Mulai Rp 22.500",
    href: "/pln",
    category: "listrik",
    accent: "#FFD98A",
    icon: "bolt",
    badge: "LARIS",
  },
  {
    slug: "bpjs",
    name: "BPJS Kesehatan",
    description: "Iuran mulai Rp 37.500",
    href: "/bpjs",
    category: "tagihan",
    accent: "#9FE0D0",
    icon: "shield",
  },
];

export const STEPS = [
  { title: "Pilih produk", desc: "Pulsa, token, game, e-wallet, atau BPJS." },
  { title: "Isi nomor & nominal", desc: "Operator terdeteksi otomatis dari nomor HP." },
  { title: "Bayar pakai QRIS", desc: "Admin memeriksa pembayaran, lalu pesanan diproses." },
] as const;

export const FAQS = [
  {
    q: "Perlu daftar akun?",
    a: "Tidak. Cukup isi nomor tujuan, pilih nominal, lalu bayar.",
  },
  {
    q: "Berapa lama prosesnya?",
    a: "Admin memeriksa pembayaran dulu sebelum pesanan diproses. Statusnya bisa dipantau di halaman Cek Transaksi.",
  },
  {
    q: "Kalau transaksi gagal?",
    a: "Hubungi CS dan sertakan nomor pesananmu supaya bisa dicek.",
  },
  {
    q: "Metode pembayaran apa saja?",
    a: "QRIS, bisa dipindai pakai m-banking atau e-wallet.",
  },
] as const;
