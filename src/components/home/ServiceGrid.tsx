"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import type { IconName } from "@/types";

export type ServiceCard = {
  name: string;
  description: string;
  /** kosong = layanan belum bisa dipesan */
  href?: string;
  category: "isi" | "listrik" | "tagihan";
  icon: IconName;
  /** warna kotak ikon */
  tone: string;
};

const FILTERS = [
  { key: "all", label: "Semua" },
  { key: "isi", label: "Isi Ulang" },
  { key: "listrik", label: "Listrik" },
  { key: "tagihan", label: "Tagihan" },
] as const;

export function ServiceGrid({ services }: { services: ServiceCard[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const visible = filter === "all" ? services : services.filter((service) => service.category === filter);

  return (
    <section id="layanan" className="mx-auto max-w-[1240px] scroll-mt-6 border-t-2 border-txt px-6 py-16 lg:py-20">
      <h2 className="text-[34px] leading-tight font-extrabold tracking-tight lg:text-[44px]">Layanan kami</h2>

      <div className="no-scrollbar mt-6 flex gap-3 overflow-x-auto px-0.5 pb-2" role="tablist" aria-label="Kategori layanan">
        {FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={filter === item.key}
            onClick={() => setFilter(item.key)}
            className={`shrink-0 cursor-pointer rounded-[10px] border-2 border-txt px-5 py-2.5 font-bold whitespace-nowrap ${
              filter === item.key ? "bg-txt text-yellow" : "bg-panel hover:bg-yellow"
            }`}
          >
            {item.label} ({item.key === "all" ? services.length : services.filter((s) => s.category === item.key).length})
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((service) => {
          const body = (
            <>
              <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-txt ${service.tone}`}>
                <Icon name={service.icon} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold">{service.name}</span>
                <span className="block text-sm text-mut">{service.description}</span>
              </span>
              {service.href ? (
                <span aria-hidden="true" className="font-extrabold">
                  →
                </span>
              ) : null}
            </>
          );

          return (
            <li key={service.name}>
              {service.href ? (
                <Link
                  href={service.href}
                  className="flex h-full items-center gap-4 rounded-2xl border-2 border-txt bg-panel p-4 shadow-hard-sm transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#111]"
                >
                  {body}
                </Link>
              ) : (
                <div className="flex h-full items-center gap-4 rounded-2xl border-2 border-dashed border-txt/50 bg-panel/60 p-4">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
