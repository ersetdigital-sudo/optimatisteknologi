"use client";

import { useMemo, useState } from "react";
import { BrandImage } from "@/components/BrandImage";
import { PaymentModal } from "@/components/payment/PaymentModal";
import { HEADER_TONE } from "@/data/accents";
import { OPERATORS, detectOperator } from "@/data/operators";
import { rp } from "@/lib/format";
import { highlights } from "@/lib/badges";
import { fullAmount } from "@/lib/item-label";
import type { ProductCatalog, ProductField, ProductItem } from "@/types";

type Selection = { group: number; item: number };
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
}: ProductViewProps) {
  const [initialSelection] = useState(() =>
    initialNominal ? findByNominal(catalog, initialNominal) : null,
  );

  const [number, setNumber] = useState(initialNumber);
  const [activeGroup, setActiveGroup] = useState(initialSelection?.group ?? 0);
  const [selected, setSelected] = useState<Selection | null>(initialSelection);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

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

  const visibleGroups = catalog.groups
    .map((group, groupIndex) => ({ group, groupIndex }))
    .filter(({ group, groupIndex }) => (catalog.tabs ? groupIndex === activeGroup : fitsOperator(group.operator)));

  const needsNumberForData =
    Boolean(catalog.detectOperator) && !operator && catalog.groups.some((group) => group.operator);

  const inputClass =
    "w-full rounded-xl border-2 border-txt bg-panel px-4 py-3 text-lg outline-none transition focus:shadow-hard-sm";

  return (
    <>
      {/* Kiri: layanan, tujuan, ringkasan. Kanan: daftar produk. */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-x-10 gap-y-6 px-5 py-8 pb-28 lg:grid-cols-[380px_minmax(0,1fr)] lg:grid-rows-[auto_auto_1fr] lg:pb-12">
        <header className={`rounded-card border-2 border-txt p-6 shadow-hard-sm ${HEADER_TONE[catalog.key] ?? "bg-panel"}`}>
          <p className="text-xs font-bold tracking-[0.2em] uppercase">Layanan</p>
          <h1 className="mt-3 text-2xl leading-tight font-extrabold sm:text-3xl">{catalog.title}</h1>
          <p className="mt-3 text-sm leading-relaxed opacity-85">{catalog.desc}</p>
        </header>

        <section className="card p-6 lg:row-start-2">
          <StepTitle number={1}>{targetLabel}</StepTitle>

          {isDynamic ? (
            groupFields && groupFields.length > 0 ? (
              <div className="mt-4 grid gap-3">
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
              <p className="mt-4 rounded-xl border-2 border-txt/20 px-4 py-3 text-sm text-mut">
                {activeGroupDef?.note ?? "Kode dikirim otomatis setelah pembayaran."}
              </p>
            )
          ) : (
            <>
              <input
                value={number}
                onChange={(event) => setNumber(event.target.value)}
                inputMode="numeric"
                autoComplete="off"
                placeholder={catalog.placeholder}
                aria-label={catalog.label}
                className={`mt-4 ${inputClass}`}
              />

              {catalog.detectOperator ? (
                operator ? (
                  <p className="mt-2 text-[13px] text-mint">
                    ✓ Terdeteksi: <b>{operator.name}</b>
                  </p>
                ) : number.replace(/\D/g, "").length >= 4 ? (
                  <p className="mt-2 text-[13px] text-danger">Operator tidak dikenali, cek lagi nomornya.</p>
                ) : null
              ) : null}
            </>
          )}

          {catalog.detectOperator ? (
            <ul className="mt-4 grid grid-cols-3 gap-2" aria-label="Operator yang didukung">
              {OPERATORS.map((op) => {
                const active = operator?.name === op.name;
                return (
                  <li
                    key={op.name}
                    className={`relative flex h-[48px] items-center justify-center rounded-xl border-2 bg-panel px-2 transition ${
                      active ? "border-txt shadow-[3px_3px_0_#ffd23f]" : "border-txt/15 opacity-45 grayscale"
                    }`}
                  >
                    {op.logo ? (
                      <BrandImage src={op.logo} alt={op.name} sizes="90px" className="object-contain p-1.5" />
                    ) : (
                      <span className="rounded bg-txt px-1.5 py-0.5 text-[11px] font-extrabold text-panel">tri.</span>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </section>

        <div className="min-w-0 lg:col-start-2 lg:row-span-3 lg:row-start-1">
          <StepTitle number={2}>Pilih produk</StepTitle>

          {catalog.tabs ? (
            <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap" role="tablist" aria-label="Pilih kategori produk">
              {catalog.groups.map((group, index) => (
                <button
                  key={group.name}
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === index}
                  onClick={() => switchGroup(index)}
                  className={`shrink-0 cursor-pointer rounded-full border-2 border-txt px-4 py-2 text-sm font-bold whitespace-nowrap ${
                    activeGroup === index ? "bg-txt text-yellow" : "bg-panel hover:bg-yellow"
                  }`}
                >
                  {group.name}
                </button>
              ))}
            </div>
          ) : null}

          {catalog.groups.length === 0 ? (
            <p className="card mt-5 p-5 text-sm text-mut">Layanan ini belum tersedia. Coba lagi nanti ya.</p>
          ) : null}

          {visibleGroups.map(({ group, groupIndex }) => {
            const marks = highlights(group.items);
            return (
              <section key={group.name} className="mt-7">
                <h2 className="text-lg font-extrabold">{group.name}</h2>
                {group.note ? <p className="mt-0.5 text-xs text-mut">{group.note}</p> : null}

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {group.items.map((item, itemIndex) => {
                    const isSelected = selected?.group === groupIndex && selected?.item === itemIndex;
                    // "Data Nasional 2 GB · 3 hari" -> judul + masa aktif di bawahnya.
                    const [title, detail] = item.name.split(" · ");
                    const highlight = marks.get(itemIndex);
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => choose(groupIndex, itemIndex)}
                        aria-pressed={isSelected}
                        aria-label={`${item.name}, ${rp(item.price)}`}
                        className={`relative flex cursor-pointer flex-col rounded-2xl border-2 border-txt p-4 text-left transition ${
                          isSelected
                            ? "translate-x-0.5 translate-y-0.5 bg-yellow shadow-[2px_2px_0_#111]"
                            : "bg-panel shadow-hard-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#111]"
                        }`}
                      >
                        {highlight ? (
                          <span
                            className={`absolute -top-2.5 right-2 rotate-3 rounded-md border-2 border-txt px-2 py-0.5 text-[10px] font-extrabold text-panel ${
                              highlight === "Termurah" ? "bg-mint" : "bg-[#d92d20]"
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
                        <span className="leading-snug font-bold break-words">{fullAmount(title)}</span>
                        {[detail, item.note].filter(Boolean).map((line) => (
                          <span key={line} className="mt-0.5 text-xs text-mut">
                            {line}
                          </span>
                        ))}
                        <span className={`mt-auto pt-2 text-lg font-extrabold ${isSelected ? "text-txt" : "text-mint"}`}>
                          {rp(item.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {needsNumberForData ? (
            <p className="card mt-7 p-5 text-sm text-mut">Isi nomor HP dulu untuk melihat paket data operatormu.</p>
          ) : null}
        </div>

        <aside className="card hidden p-6 lg:sticky lg:top-6 lg:row-start-3 lg:block">
          <StepTitle number={3}>Ringkasan</StepTitle>
          <dl className="mt-4 grid gap-3 text-sm">
            {[
              ["Produk", fullAmount(selectedItem?.name ?? "-")],
              [targetLabel, target || "-"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-mut">{label}</dt>
                <dd className="text-right font-semibold break-all">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex items-center justify-between gap-3 border-t-2 border-dashed border-txt/25 pt-4">
            <span className="text-sm text-mut">Total</span>
            <span className="hd text-2xl font-extrabold">{rp(selectedItem?.price ?? 0)}</span>
          </div>
          <button type="button" onClick={openPayment} className="btn mt-4 w-full bg-yellow">
            Bayar sekarang
          </button>
          {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
        </aside>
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
              <p className="truncate text-xs text-mut">
                {selectedItem ? fullAmount(selectedItem.name) : "Belum ada produk dipilih"}
              </p>
              <p className="hd text-xl font-bold">{rp(selectedItem?.price ?? 0)}</p>
            </div>
            <button type="button" onClick={openPayment} className="btn shrink-0 bg-yellow px-8">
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
        productName={fullAmount(selectedItem?.name ?? "-")}
        productPrice={selectedItem?.price ?? 0}
        target={target}
        input={orderInput}
        brandSlug={brandSlug}
        methods={methods}
        qrisImageUrl={qrisImageUrl}
      />
    </>
  );
}

function StepTitle({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-extrabold">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-txt text-sm text-yellow">{number}</span>
      {children}
    </p>
  );
}
