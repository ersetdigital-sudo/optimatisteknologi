import Link from "next/link";

const FACTS = [
  { value: "100%", label: "Harga transparan" },
  { value: "QRIS", label: "Bayar dari bank atau e-wallet apa pun" },
  { value: "24/7", label: "Pesan kapan saja" },
];

const TILES = [
  { href: "/pulsa", name: "Pulsa", desc: "Semua operator nasional", tone: "y", icon: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></> },
  { href: "/pulsa?jenis=data", name: "Paket Data", desc: "Kuota harian hingga bulanan", tone: "w", tilt: "rotate-2", icon: <path d="M2 9a15 15 0 0120 0M5 13a10 10 0 0114 0M8.5 16.5a5 5 0 017 0" /> },
  { href: "/pln", name: "Token PLN", desc: "Token listrik prabayar", tone: "k", icon: <path d="M13 2L4 14h7l-1 8 9-12h-7z" /> },
  { href: "/ewallet", name: "E-Wallet", desc: "Saldo DANA, OVO, GoPay", tone: "w", icon: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></> },
  { href: "/game", name: "Top Up Game", desc: "Diamond, UC, dan lainnya", tone: "g", tilt: "-rotate-2", icon: <><rect x="2" y="7" width="20" height="11" rx="4" /><path d="M7 11v3M5.5 12.5h3" /></> },
  { href: "/bpjs", name: "BPJS", desc: "Iuran BPJS Kesehatan", tone: "w", icon: <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" /> },
];

const TONES: Record<string, { box: string; icon: string; desc: string }> = {
  y: { box: "bg-yellow", icon: "text-txt", desc: "text-mut" },
  w: { box: "bg-panel", icon: "text-txt", desc: "text-mut" },
  k: { box: "bg-txt text-panel", icon: "text-yellow", desc: "text-panel/75" },
  g: { box: "bg-mint text-panel", icon: "text-panel", desc: "text-panel/85" },
};

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 pt-10 pb-16 lg:grid-cols-[1.15fr_.85fr] lg:pt-14">
      <div className="min-w-0">
        <p className="mb-5 flex items-center gap-2.5 text-sm font-bold tracking-wide text-mut">
          <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-mint" />
          Platform pembayaran digital · pesan kapan saja
        </p>
        <h1 className="text-[40px] leading-[1.08] font-extrabold tracking-tight sm:text-[54px] lg:text-[64px]">
          Semua tagihan digital,
          <br />
          <mark className="mt-1.5 inline-block rounded-[10px] bg-yellow px-3 text-txt">lunas di satu tempat.</mark>
        </h1>
        <p className="mt-7 max-w-[540px] text-lg leading-relaxed">
          Pulsa, paket data, token listrik, e-wallet, voucher game, hingga iuran BPJS. Pilih layanan,
          scan QRIS, dan pesanan diproses setelah pembayaran diverifikasi.{" "}
          <b className="border-b-[3px] border-yellow">Tanpa registrasi, tanpa biaya tersembunyi.</b>
        </p>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <Link href="/pulsa" className="btn bg-yellow">
            Mulai Transaksi
          </Link>
          <Link href="/cek" className="btn bg-panel">
            Lacak Pesanan
          </Link>
        </div>

        <dl className="mt-9 grid grid-cols-3 overflow-hidden rounded-[14px] border-2 border-txt bg-panel">
          {FACTS.map((fact) => (
            <div key={fact.value} className="flex flex-col-reverse justify-end border-r-2 border-txt p-3 last:border-r-0 sm:p-4">
              <dt className="text-xs text-mut sm:text-[13px]">{fact.label}</dt>
              <dd className="text-xl font-extrabold sm:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ul id="layanan" className="grid scroll-mt-6 grid-cols-2 gap-4">
        {TILES.map((tile) => (
          <li key={tile.name} className={tile.tilt}>
            <Link
              href={tile.href}
              className={`flex h-full min-h-[150px] flex-col gap-3 rounded-2xl border-2 border-txt p-5 shadow-hard transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_#111] ${TONES[tile.tone].box}`}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-[30px] w-[30px] ${TONES[tile.tone].icon}`}
              >
                {tile.icon}
              </svg>
              <span className="mt-auto text-lg font-extrabold sm:text-xl">{tile.name}</span>
              <span className={`-mt-2 text-[13px] ${TONES[tile.tone].desc}`}>{tile.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
