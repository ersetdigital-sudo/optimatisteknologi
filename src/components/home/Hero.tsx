import Link from "next/link";

const POINTS = ["Tanpa daftar akun", "Harga tampil sebelum bayar", "Status dicek pakai nomor pesanan"];

export function Hero() {
  return (
    <section className="hero-bg text-white">
      <div className="mx-auto max-w-3xl px-5 pt-14 pb-28 text-center lg:pt-20 lg:pb-32">
        <h1 className="text-4xl leading-tight font-bold text-balance sm:text-5xl">
          Isi ulang dan bayar kebutuhan digital di satu tempat.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-white/85 sm:text-lg">
          Pulsa, paket data, token PLN, e-wallet, top up game, dan iuran BPJS. Pembayaran pakai QRIS.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/#layanan"
            className="rounded-full bg-[#fbbf24] px-7 py-3 font-semibold text-txt transition hover:brightness-105 focus-visible:outline-white"
          >
            Pilih layanan
          </Link>
          <Link
            href="/cek"
            className="rounded-full border border-white/40 px-7 py-3 font-semibold transition hover:bg-white/10 focus-visible:outline-white"
          >
            Cek transaksi
          </Link>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
          {POINTS.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex h-5 w-5 items-center justify-center rounded-full bg-[#fbbf24] text-[11px] font-bold text-txt"
              >
                ✓
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
