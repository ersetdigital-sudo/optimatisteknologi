import Link from "next/link";
import { BrandImage } from "@/components/BrandImage";
import { Icon } from "@/components/Icons";
import { accentStyle } from "@/data/accents";
import { OPERATORS } from "@/data/operators";
import type { Service } from "@/types";

/** Menu layanan yang menempel di bawah hero, plus daftar operator yang didukung. */
export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <section id="layanan" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-14">
      <div className="card relative -mt-16 p-5 shadow-xl shadow-txt/10 sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">Layanan kami</h2>

        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={service.href}
                style={accentStyle(service.slug)}
                className="flex h-full flex-col items-center rounded-2xl border border-(--accent)/20 bg-(--accent)/6 px-3 py-5 text-center transition hover:-translate-y-1 hover:border-(--accent) hover:shadow-lg"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-(--accent) text-white">
                  <Icon name={service.icon} />
                </span>
                <span className="mt-3 text-sm font-semibold">{service.name}</span>
                <span className="mt-1 text-xs text-mut">{service.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex flex-col items-center gap-5">
        <p className="text-sm font-semibold text-mut">Pulsa &amp; paket data untuk</p>
        <ul className="grid w-full max-w-3xl grid-cols-3 items-center gap-5 sm:grid-cols-6">
          {OPERATORS.map((operator) => (
            <li key={operator.name} className="relative flex h-9 items-center justify-center">
              {operator.logo ? (
                <BrandImage src={operator.logo} alt={operator.name} sizes="96px" className="object-contain" />
              ) : (
                <span className="text-lg font-extrabold">tri</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
