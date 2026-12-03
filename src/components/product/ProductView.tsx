"use client";

import Link from "next/link";
import { Coins, Gem, ShieldPlus, Smartphone, Ticket, Wallet, Wifi, Zap, type LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { BrandImage } from "@/components/BrandImage";
import { Icon } from "@/components/Icons";
import { PaymentModal } from "@/components/payment/PaymentModal";
import { HEADER_TONE } from "@/data/accents";
import { OPERATORS, detectOperator } from "@/data/operators";
import { rp } from "@/lib/format";
import { highlights } from "@/lib/badges";
import { itemLabel } from "@/lib/item-label";
import type { IconName, ProductCatalog, ProductField, ProductItem } from "@/types";

type Selection = { group: number; item: number };
/** Katalog pulsa dibagi dua: pulsa biasa dan paket data (grup yang punya operator). */
type Kind = "pulsa" | "data";

const KINDS: { key: Kind; label: string }[] = [
  { key: "pulsa", label: "Pulsa" },
  { key: "data", label: "Paket Data" },
];

/** Ikon dan warna badge jenis produk di kartu nominal. */
const UNIT_ICONS: Record<string, LucideIcon> = {
  pulsa: Smartphone,
  pln: Zap,
  ewallet: Wallet,
  bpjs: ShieldPlus,
};
const UNIT_TONES: Record<string, string> = {
  pulsa: "bg-yellow",
  pln: "bg-[#ffe7a3]",
  ewallet: "bg-[#cfe6ff]",
  game: "bg-[#ffd3ea]",
  bpjs: "bg-[#c9f2df]",
};

const ICONS: Record<string, IconName> = {
  pulsa: "phone",
  pln: "bolt",
  ewallet: "wallet",
  game: "gamepad",
  bpjs: "shield",
};

type CheckoutMethod = {
  id: string;
  name: string;
  fee: number;
  type: "qr" | "ewallet" | "va";
};

type ProductViewProps = {
  catalog: ProductCatalog;
  methods: CheckoutMethod[];
  brandSlug: string;
  qrisImageUrl: string | null;
  /** nomor tujuan dari query string */
  initialNumber?: string;
  /** nominal terpilih dari query string */
  initialNominal?: string;
  initialKind?: string;
};

/** Nominal dari beranda dalam ribuan: 20 -> "… 20rb", 1000 -> "… 1jt". */
function findByNominal(catalog: ProductCatalog, nominal: string): Selection | null {
  const n = Number(nominal);
  if (!Number.isFinite(n)) return null;

  const suffix = n >= 1000 ? ` ${n / 1000}jt` : ` ${n}rb`;
  for (let g = 0; g < catalog.groups.length; g++) {
    const index = catalog.groups[g].items.findIndex((item) => item.name.endsWith(suffix));
    if (index >= 0) return { group: g, item: index };
  }
  return null;
}

/** Isi awal field dari query string, mis. "12345678 (1234)" -> User ID + Zone ID. */
function seedValues(fields: ProductField[], raw: string): Record<string, string> {
  const out: Record<string, string> = {};
  const trimmed = raw.trim();
  const digits = trimmed.match(/\d+/g) ?? [];

  fields.forEach((field, index) => {
    if (field.type === "select") {
      out[field.key] = field.defaultValue ?? field.options?.[0] ?? "";
      return;
    }
    if (!trimmed) return;
    if (fields.length === 1) {
      out[field.key] = field.type === "number" ? (digits[0] ?? "") : trimmed;
    } else if (digits[index]) {
      out[field.key] = digits[index];
    }
  });

  return out;
}

/** Gabungkan nilai field jadi satu string tujuan, mis. "12345678 (1234)". */
function composeTarget(fields: ProductField[], values: Record<string, string>): string {
  if (fields.length === 0) return "Dikirim otomatis";
  const parts: string[] = [];
  for (const field of fields) {
    const value = (values[field.key] ?? "").trim();
    // Kalau field wajibnya kosong, berhenti — jangan tampilkan field berikutnya.
    if (!value) {
      if (field.required !== false) break;
      continue;
    }
    parts.push(`${field.prefix ?? ""}${value}${field.suffix ?? ""}`);
  }
  return parts.join(" ");
}

export function ProductView({
  catalog,
  methods,
  brandSlug,
  qrisImageUrl,
  initialNumber = "",
  initialNominal,
  initialKind,
}: ProductViewProps) {
  const [initialSelection] = useState(() =>
    initialNominal ? findByNominal(catalog, initialNominal) : null,
  );

  const [number, setNumber] = useState(initialNumber);
  const [activeGroup, setActiveGroup] = useState(initialSelection?.group ?? 0);
  const [selected, setSelected] = useState<Selection | null>(initialSelection);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [kind, setKind] = useState<Kind>(initialKind === "data" ? "data" : "pulsa");

  const activeGroupDef = catalog.groups[activeGroup];
  /** Katalog dengan `fields` per group (game) punya form sendiri per tab. */
  const groupFields = activeGroupDef?.fields;
  const isDynamic = groupFields !== undefined;

  const [values, setValues] = useState<Record<string, string>>(() =>
    isDynamic ? seedValues(groupFields ?? [], initialNumber) : {},
  );

  const operator = useMemo(
    () => (catalog.detectOperator ? detectOperator(number) : null),
    [catalog.detectOperator, number],
  );

  // Paket operator lain tidak boleh ikut terbayar setelah nomornya diganti.
  const fitsOperator = (groupOperator?: string) => !groupOperator || groupOperator === operator?.name;

  const selectedGroup = selected ? catalog.groups[selected.group] : undefined;
  const selectedItem: ProductItem | null =
    selected && selectedGroup && fitsOperator(selectedGroup.operator)
      ? (selectedGroup.items[selected.item] ?? null)
      : null;

  const hasKinds = Boolean(catalog.detectOperator) && catalog.groups.some((group) => group.operator);

  const visibleGroups = catalog.groups
    .map((group, groupIndex) => ({ group, groupIndex }))
    .filter(({ group, groupIndex }) => {
      if (catalog.tabs) return groupIndex === activeGroup;
      if (hasKinds && Boolean(group.operator) !== (kind === "data")) return false;
      return fitsOperator(group.operator);
    });

  // Pilihan dari tab lain tidak boleh ikut terbayar.
  const switchKind = (next: Kind) => {
    setKind(next);
    setSelected(null);
    setError(null);
  };

  const switchGroup = (index: number) => {
    setActiveGroup(index);
    setSelected(null);
    setError(null);

    // Mulai bersih: ID game sebelumnya tidak boleh ikut ke game lain.
    const nextFields = catalog.groups[index]?.fields;
    if (nextFields) {
      const fresh: Record<string, string> = {};
      for (const field of nextFields) {
        if (field.type === "select") {
          fresh[field.key] = field.defaultValue ?? field.options?.[0] ?? "";
        }
      }
      setValues(fresh);
    }
  };

  const choose = (group: number, item: number) => {
    setSelected({ group, item });
    setError(null);
  };

  const setValue = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const target = isDynamic ? composeTarget(groupFields ?? [], values) : number.trim();

  const targetLabel = isDynamic
    ? groupFields && groupFields.length > 0
      ? groupFields.map((field) => field.label).join(" + ")
      : (activeGroupDef?.targetLabel ?? "Pengiriman")
    : catalog.label;

  const openPayment = () => {
    if (isDynamic) {
      const missing = (groupFields ?? []).filter(
        (field) => field.required !== false && !(values[field.key] ?? "").trim(),
      );
      if (missing.length > 0) {
        setError(`Isi ${missing.map((field) => field.label).join(" & ")} dulu ya.`);
        return;
      }
    } else if (!number.trim()) {
      setError(`Isi ${catalog.label.toLowerCase()} dulu ya.`);
      return;
    }
    if (!selectedItem) {
      setError("Pilih produknya dulu ya.");
      return;
    }
    setError(null);
    setModalOpen(true);
  };

  const orderInput = isDynamic
    ? { ...values, nomor_tujuan: target }
    : { nomor_tujuan: number.trim() };

  const inputClass =
    "w-full rounded-xl border border-txt/15 bg-panel px-4 py-3 text-lg outline-none transition focus:border-(--accent) focus:ring-4 focus:ring-(--accent)/15";

  return (
    <div style={{ "--accent": "#111111" } as React.CSSProperties}>
      <main className="mx-auto max-w-6xl px-5 py-6 pb-28 lg:pb-12">
        <nav aria-label="Breadcrumb" className="text-sm text-mut">
          <Link href="/" className="hover:text-(--accent)">
            Beranda
          </Link>
          <span aria-hidden="true" className="px-2">
            /
          </span>
          <span className="text-txt">{catalog.title}</span>
        </nav>

        <header className={`mt-3 flex items-center gap-4 rounded-card border-2 border-txt p-4 shadow-hard sm:p-5 ${HEADER_TONE[catalog.key] ?? "bg-panel"}`}>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-txt bg-panel text-txt sm:h-14 sm:w-14">
            <Icon name={ICONS[catalog.key] ?? "phone"} />
          </span>
          <div className="min-w-0">
            <h1 className="text-xl leading-tight font-extrabold sm:text-2xl">{catalog.title}</h1>
            <p className="mt-1 text-xs opacity-85 sm:text-sm">{catalog.desc}</p>
          </div>
        </header>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="grid min-w-0 grid-cols-1 gap-6">
            <section className="card p-5 sm:p-6">
              <StepTitle number={1}>{targetLabel}</StepTitle>

              {isDynamic ? (
                groupFields && groupFields.length > 0 ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {groupFields.map((field) => (
                      <div key={field.key}>
                        <label htmlFor={`field-${field.key}`} className="mb-1.5 block text-xs text-mut">
                          {field.label}
                        </label>
                        {field.type === "select" ? (
                          <select
                            id={`field-${field.key}`}
                            value={values[field.key] ?? ""}
                            onChange={(event) => setValue(field.key, event.target.value)}
                            className={`cursor-pointer ${inputClass}`}
                          >
                            {field.options?.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            id={`field-${field.key}`}
                            value={values[field.key] ?? ""}
                            onChange={(event) => setValue(field.key, event.target.value)}
                            inputMode={field.type === "number" ? "numeric" : "text"}
                            autoComplete="off"
                            placeholder={field.placeholder}
                            className={inputClass}
                          />
                        )}
                        {field.hint ? <p className="mt-1.5 text-[11px] text-mut">{field.hint}</p> : null}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 rounded-xl bg-(--accent)/8 px-4 py-3 text-sm text-mut">
                    {activeGroupDef?.note ?? "Kode dikirim otomatis setelah pembayaran."}
                  </p>
                )
              ) : (
                <>
                  <div className="relative mt-4">
                    <input
                      value={number}
                      onChange={(event) => setNumber(event.target.value)}
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder={catalog.placeholder}
                      aria-label={catalog.label}
                      className={`${inputClass} ${operator ? "pr-[110px]" : ""}`}
                    />
                    {operator ? (
                      <span className="absolute top-1/2 right-2 flex h-[34px] w-[92px] -translate-y-1/2 items-center justify-center">
                        {operator.logo ? (
                          <BrandImage src={operator.logo} alt={operator.name} sizes="84px" className="object-contain" />
                        ) : (
                          <span className="text-lg font-extrabold">tri</span>
                        )}
                      </span>
                    ) : null}
                  </div>

                  {catalog.detectOperator ? (
                    operator ? (
                      <p className="mt-2 text-[13px] text-mint">
                        ✓ Terdeteksi: <b>{operator.name}</b>
                      </p>
                    ) : number.replace(/\D/g, "").length >= 4 ? (
                      <p className="mt-2 text-[13px] text-danger">Operator tidak dikenali, cek lagi nomornya.</p>
                    ) : (
                      <p className="mt-2 text-[13px] text-mut">
                        Untuk {OPERATORS.map((op) => op.name).join(", ")}.
                      </p>
                    )
                  ) : null}
                </>
              )}
            </section>

            <section className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <StepTitle number={2}>Pilih produk</StepTitle>

                {hasKinds ? (
                  <div className="flex rounded-full bg-txt/5 p-1 text-sm font-semibold" role="tablist" aria-label="Jenis produk">
                    {KINDS.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        role="tab"
                        aria-selected={kind === item.key}
                        onClick={() => switchKind(item.key)}
                        className={`cursor-pointer rounded-full px-4 py-1.5 transition ${
                          kind === item.key ? "bg-(--accent) text-white" : "text-mut hover:text-txt"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              {catalog.tabs ? (
                <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Pilih kategori produk">
                  {catalog.groups.map((group, index) => (
                    <button
                      key={group.name}
                      type="button"
                      role="tab"
                      aria-selected={activeGroup === index}
                      onClick={() => switchGroup(index)}
                      className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition ${
                        activeGroup === index
                          ? "border-(--accent) bg-(--accent) text-white"
                          : "border-txt/15 hover:border-(--accent)"
                      }`}
                    >
                      {group.name}
                    </button>
                  ))}
                </div>
              ) : null}

              {visibleGroups.length === 0 ? (
                <p className="mt-4 rounded-xl bg-(--accent)/8 px-4 py-3 text-sm text-mut">
                  {hasKinds && kind === "data" && !operator
                    ? "Isi nomor HP dulu untuk melihat paket data operatormu."
                    : "Produk belum tersedia. Coba lagi nanti ya."}
                </p>
              ) : null}

              {visibleGroups.map(({ group, groupIndex }) => {
                const marks = highlights(group.items);
                return (
                <div key={group.name} className="mt-5">
                  <h2 className="text-sm font-semibold">
                    {group.name}
                    {catalog.key === "game" ? ` · isi ${itemLabel(group.items[0].name).sub}` : ""}
                  </h2>
                  {group.note ? <p className="mt-0.5 text-xs text-mut">{group.note}</p> : null}

                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                    {group.items.map((item, itemIndex) => {
                      const isSelected = selected?.group === groupIndex && selected?.item === itemIndex;
                      const { head, sub } = itemLabel(item.name);
                      // "AIGO Mini · 3 hari" -> badge "3 hari", keterangan "AIGO Mini".
                      const days = sub.match(/\s*·\s*(\d+ hari)$/);
                      const detail = days ? sub.slice(0, days.index) : "";
                      const badge = days?.[1] ?? (item.name.includes("Pass") ? "Pass" : sub || catalog.title);
                      const UnitIcon = group.operator ? Wifi : badge === "Pass" ? Ticket : badge === "Diamond" ? Gem : UNIT_ICONS[catalog.key] ?? Coins;
                      const highlight = marks.get(itemIndex);
                      const showPill = Boolean(days) || item.name.includes("Pass");
                      const tone = isSelected ? "bg-panel" : (UNIT_TONES[catalog.key] ?? "bg-yellow");
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => choose(groupIndex, itemIndex)}
                          aria-pressed={isSelected}
                          aria-label={`${item.name}, ${rp(item.price)}`}
                          className={`relative flex cursor-pointer flex-col items-start rounded-xl border-2 border-txt p-3 text-left transition ${
                            isSelected ? "translate-x-0.5 translate-y-0.5 bg-yellow shadow-[2px_2px_0_#111]" : "bg-panel shadow-hard-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#111]"
                          }`}
                        >
                          {highlight ? (
                            <span
                              className={`absolute -top-2.5 right-2 rotate-3 rounded-md border-2 border-txt px-2 py-0.5 text-[10px] font-extrabold ${
                                highlight === "Termurah" ? "bg-mint text-panel" : "bg-[#d92d20] text-panel"
                              }`}
                            >
                              {highlight}
                            </span>
                          ) : null}
                          {isSelected ? (
                            <span aria-hidden="true" className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-txt text-xs font-bold text-yellow">
                              ✓
                            </span>
                          ) : null}
                          {showPill ? (
                            <span className={`mb-2.5 inline-flex max-w-full items-center gap-1 rounded-full border-2 border-txt px-2 py-0.5 text-[11px] font-bold ${tone}`}>
                              <UnitIcon aria-hidden="true" size={12} className="shrink-0" />
                              <span className="truncate">{badge}</span>
                            </span>
                          ) : null}
                          <span className="flex max-w-full items-center gap-2">
                            {showPill ? null : (
                              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-txt ${tone}`}>
                                <UnitIcon aria-hidden="true" size={16} />
                              </span>
                            )}
                            <span className={`hd min-w-0 leading-tight font-extrabold break-words ${head.length > 8 ? "text-base" : head.length > 5 ? "text-lg" : "text-2xl"}`}>
                              {head}
                            </span>
                          </span>
                          {[detail, item.note].filter(Boolean).map((line) => (
                            <span key={line} className="mt-1 text-[11px] leading-snug text-mut">
                              {line}
                            </span>
                          ))}
                          <span className="mt-auto pt-3">
                            <span className="inline-block rounded-lg bg-txt px-2.5 py-1 text-sm font-bold whitespace-nowrap text-yellow">
                              {rp(item.price)}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                );
              })}
            </section>
          </div>

          <aside className="card hidden overflow-hidden lg:sticky lg:top-24 lg:block">
            <p className="border-b-2 border-txt bg-yellow px-5 py-4 font-extrabold">Detail pesanan</p>
            <div className="p-5">
              <dl className="grid gap-3 text-sm">
                {[
                  ["Layanan", catalog.title],
                  ["Produk", selectedItem?.name ?? "-"],
                  [targetLabel, target || "-"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="text-mut">{label}</dt>
                    <dd className="text-right font-semibold break-all">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-txt/20 pt-4">
                <span className="text-sm text-mut">Total</span>
                <span className="hd text-2xl font-bold">{rp(selectedItem?.price ?? 0)}</span>
              </div>
              <button
                type="button"
                onClick={openPayment}
                className="btn mt-4 w-full bg-yellow"
              >
                Bayar sekarang
              </button>
              {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
              <p className="mt-3 text-center text-xs text-mut">Bayar pakai QRIS, tanpa daftar akun.</p>
            </div>
          </aside>
        </div>
      </main>

      {/* Action bar mobile: pilih produk + total selalu kelihatan tanpa scroll jauh */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        {error ? (
          <p className="mx-5 mb-2 rounded-xl border border-danger/30 bg-panel px-3 py-2 text-center text-xs text-danger">
            {error}
          </p>
        ) : null}

        <div className="border-t-2 border-txt bg-panel px-5 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs text-mut">{selectedItem?.name ?? "Belum ada produk dipilih"}</p>
              <p className="hd text-xl font-bold">{rp(selectedItem?.price ?? 0)}</p>
            </div>
            <button
              type="button"
              onClick={openPayment}
              className="btn shrink-0 bg-yellow px-8"
            >
              Bayar
            </button>
          </div>
        </div>
      </div>

      <PaymentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        serviceTitle={catalog.title}
        serviceLabel={targetLabel}
        serviceId={catalog.dbServiceId ?? null}
        productId={selectedItem?.dbId ?? null}
        productName={selectedItem?.name ?? "-"}
        productPrice={selectedItem?.price ?? 0}
        target={target}
        input={orderInput}
        brandSlug={brandSlug}
        methods={methods}
        qrisImageUrl={qrisImageUrl}
      />
    </div>
  );
}

function StepTitle({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-semibold">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-txt text-sm text-yellow">
        {number}
      </span>
      {children}
    </p>
  );
}
