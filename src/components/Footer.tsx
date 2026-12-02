import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SITE } from "@/data/site";

const COLUMNS = [
  {
    title: "Layanan",
    links: [
      { label: "Pulsa & Paket Data", href: "/pulsa" },
      { label: "Token PLN", href: "/pln" },
      { label: "E-Wallet", href: "/ewallet" },
      { label: "Top Up Game", href: "/game" },
      { label: "BPJS Kesehatan", href: "/bpjs" },
    ],
  },
  {
    title: "Bantuan",
    links: [
      { label: "Pertanyaan umum", href: "/#faq" },
      { label: "Cek Transaksi", href: "/cek" },
    ],
  },
];

export function Footer() {
  // Kontak hanya tampil kalau sudah diisi; tidak ada data karangan.
  const contacts = [
    SITE.waNumber ? { label: "WhatsApp CS", href: `https://wa.me/${SITE.waNumber}` } : null,
    SITE.email ? { label: SITE.email, href: `mailto:${SITE.email}` } : null,
  ].filter((item) => item !== null);

  return (
    <footer className="bg-[#0b1b33] text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 pb-32 lg:pb-12">
        <div className="grid gap-8 sm:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo width={200} inverted />
            <p className="mt-4 max-w-xs text-sm text-white/70">{SITE.description}</p>
            {SITE.address ? <p className="mt-3 max-w-xs text-sm text-white/70">{SITE.address}</p> : null}
            {contacts.map((item) => (
              <a key={item.href} href={item.href} className="mt-3 block text-sm font-semibold text-[#5eead4]">
                {item.label}
              </a>
            ))}
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-sm font-semibold">{column.title}</p>
              <ul className="mt-3 grid gap-2 text-sm text-white/70">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-10 border-t border-white/15 pt-6 text-sm text-white/70">
          © {new Date().getFullYear()} {SITE.name}
        </p>
      </div>
    </footer>
  );
}
