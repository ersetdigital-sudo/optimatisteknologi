import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import type { Service } from "@/types";

const HIGHLIGHT = ["pulsa", "paket-data", "token-pln", "ewallet", "game"];

export function Hero({ services }: { services: Service[] }) {
  return (
    <section className="glow relative overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-24 lg:grid-cols-2">
        <div>
          <Reveal>
            <h1 className="text-4xl leading-[1.08] font-extrabold sm:text-5xl">
              Isi ulang apa saja,
              <br />
              <span className="text-mint">dari satu tempat.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg text-mut">
              Pulsa, paket data, token PLN, e-wallet, top up game, dan iuran BPJS. Tanpa daftar akun,
              bayar pakai QRIS.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/#isi"
                className="rounded-full bg-lime px-7 py-4 font-bold text-bg transition hover:brightness-95"
              >
                Isi ulang sekarang
              </Link>
              <Link
                href="/#layanan"
                className="rounded-full border border-white/25 px-7 py-4 font-bold transition hover:border-white/60"
              >
                Lihat layanan
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={40}>
          <div className="mx-auto max-w-sm rounded-card bg-lime p-5 text-bg sm:p-6 shadow-2xl shadow-black/40">
            <p className="text-sm font-bold">Daftar harga singkat</p>
            <ul className="mt-4 divide-y divide-bg/15">
              {services
                .filter((service) => HIGHLIGHT.includes(service.slug))
                .map((service) => (
                  <li key={service.slug}>
                    <Link href={service.href} className="flex items-center justify-between gap-3 py-3">
                      <span className="shrink-0 font-extrabold">{service.name}</span>
                      <span className="text-right text-xs sm:text-sm">{service.description} →</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
