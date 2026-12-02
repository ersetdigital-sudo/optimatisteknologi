"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BrandImage } from "@/components/BrandImage";
import { PaymentModal } from "@/components/payment/PaymentModal";
import { accentStyle } from "@/data/accents";
import { OPERATORS, detectOperator } from "@/data/operators";
import { rp } from "@/lib/format";
import { itemLabel } from "@/lib/item-label";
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

  return (
    <>
      <main
        style={accentStyle(catalog.key)}
        className="mx-auto grid max-w-6xl items-start gap-x-8 gap-y-6 px-5 py-8 pb-28 lg:grid-cols-[380px_1fr] lg:grid-rows-[auto_auto_1fr] lg:pb-10">
        <header className="rounded-card bg-[linear-gradient(120deg,#0b2a5b,var(--accent))] p-4 text-white sm:p-7 lg:col-span-2">
          <h1 className="text-2xl leading-tight font-bold sm:text-4xl">{catalog.title}</h1>
          <p className="mt-2 max-w-xl text-xs text-white/85 sm:text-base">{catalog.desc}</p>
          <ul className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold sm:mt-4 sm:gap-2 sm:text-sm">
            {["Tanpa daftar akun", "Bayar pakai QRIS", "Status bisa dicek kapan saja"].map((point) => (
              <li key={point} className="flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 sm:px-3 sm:py-1.5">
                <span aria-hidden="true">✓</span>
                {point}
              </li>
            ))}
          </ul>
        </header>

        <div className="lg:row-start-2">
          <div className="card p-5 sm:p-6">
            <p className="text-sm font-bold">
              <span className="text-(--accent)">1.</span> {targetLabel}
            </p>

            {isDynamic ? (
              groupFields && groupFields.length > 0 ? (
                <div className="mt-3 grid gap-3">
                  {groupFields.map((field) => (
                    <div key={field.key}>
                      <label
                        htmlFor={`field-${field.key}`}
                        className="mb-1.5 block text-xs text-mut"
                      >
                        {field.label}
                      </label>
                      {field.type === "select" ? (
                        <div className="relative">
                          <select
                            id={`field-${field.key}`}
                            value={values[field.key] ?? ""}
                            onChange={(event) => setValue(field.key, event.target.value)}
                            className="w-full cursor-pointer appearance-none rounded-xl border border-txt/10 bg-txt/5 px-4 py-3 pr-10 text-lg outline-none transition focus:border-lime [&>option]:bg-panel [&>option]:text-txt"
                          >
                            {field.options?.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-mut"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </div>
                      ) : (
                        <input
                          id={`field-${field.key}`}
                          value={values[field.key] ?? ""}
                          onChange={(event) => setValue(field.key, event.target.value)}
                          inputMode={field.type === "number" ? "numeric" : "text"}
                          autoComplete="off"
                          placeholder={field.placeholder}
                          aria-label={field.label}
                          className="w-full rounded-xl border border-txt/10 bg-txt/5 px-4 py-3 text-lg outline-none transition focus:border-lime"
                        />
                      )}
                      {field.hint ? (
                        <p className="mt-1.5 text-[11px] text-mut">{field.hint}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 rounded-xl border border-txt/10 bg-txt/5 px-4 py-3 text-sm text-mut">
                  {activeGroupDef?.note ?? "Kode dikirim otomatis setelah pembayaran."}
                </p>
              )
            ) : (
              <>
                <div className="relative mt-3">
                  <input
                    value={number}
                    onChange={(event) => setNumber(event.target.value)}
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder={catalog.placeholder}
                    aria-label={catalog.label}
                    className="w-full rounded-xl border border-txt/10 bg-txt/5 px-4 py-3 pr-[110px] text-lg outline-none transition focus:border-lime"
                  />
                  {operator?.logo ? (
                    <span className="absolute top-1/2 right-2 flex h-[34px] w-[92px] -translate-y-1/2 items-center justify-center rounded-lg bg-white px-2">
                      <BrandImage
                        src={operator.logo}
                        alt={operator.name}
                        sizes="84px"
                        className="object-contain"
                      />
                    </span>
                  ) : null}
                </div>

                {catalog.detectOperator ? (
                  operator ? (
                    <p className="mt-2 text-[13px] text-mint">
                      ✓ Terdeteksi: <b>{operator.name}</b>
                    </p>
                  ) : number.replace(/\D/g, "").length >= 4 ? (
                    <p className="mt-2 text-[13px] text-danger">
                      Operator tidak dikenali, cek lagi nomornya.
                    </p>
                  ) : null
                ) : null}
              </>
            )}

            {catalog.detectOperator && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {OPERATORS.map((op) => {
                  const isActive = operator?.name === op.name;
                  return (
                    <div
                      key={op.name}
                      title={op.name}
                      className={`relative flex h-[46px] items-center justify-center rounded-xl border-2 bg-white px-2 transition ${
                        isActive
                          ? "border-lime opacity-100 shadow-[0_0_0_3px_rgba(0,70,67,0.18)]"
                          : "border-txt/10 opacity-40 grayscale"
                      }`}
                    >
                      {op.logo ? (
                        <BrandImage
                          src={op.logo}
                          alt={op.name}
                          sizes="72px"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <span
                          className="rounded px-1.5 py-0.5 text-[11px] font-black text-white"
                          style={{ background: op.color }}
                        >
                          tri.
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-2">
          <p className="mb-5 text-sm font-bold">
            <span className="text-(--accent)">2.</span> Pilih produk
          </p>

          {catalog.tabs && (
            <div
              className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1.5"
              role="tablist"
              aria-label="Pilih kategori produk"
            >
              {catalog.groups.map((group, index) => (
                <button
                  key={group.name}
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === index}
                  onClick={() => switchGroup(index)}
                  className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-bold whitespace-nowrap transition ${
                    activeGroup === index
                      ? "border-(--accent) bg-(--accent) text-white"
                      : "border-txt/15 bg-panel text-txt hover:border-(--accent)"
                  }`}
                >
                  {group.name}
                </button>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={catalog.tabs ? activeGroup : "all"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="grid gap-8"
            >
              {catalog.groups.length === 0 ? (
                <p className="card p-5 text-sm text-mut">Layanan ini belum tersedia. Coba lagi nanti ya.</p>
              ) : null}
              {catalog.detectOperator && !operator && catalog.groups.some((group) => group.operator) ? (
                <p className="card p-4 text-sm text-mut">Isi nomor HP dulu untuk melihat paket data operatormu.</p>
              ) : null}
              {catalog.groups.map((group, groupIndex) => {
                if (catalog.tabs && groupIndex !== activeGroup) return null;
                if (!fitsOperator(group.operator)) return null;

                return (
                  <section key={group.name}>
                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3">
                      <h2 className="text-lg font-bold">{group.name}</h2>
                      {group.note ? <span className="text-xs text-mut">{group.note}</span> : null}
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {group.items.map((item, itemIndex) => {
                        const isSelected =
                          selected?.group === groupIndex && selected?.item === itemIndex;
                        const { head, sub } = itemLabel(item.name);
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => choose(groupIndex, itemIndex)}
                            aria-pressed={isSelected}
                            aria-label={`${item.name}, ${rp(item.price)}`}
                            className={`flex cursor-pointer flex-col overflow-hidden rounded-2xl text-left transition hover:-translate-y-0.5 ${
                              isSelected
                                ? "border-t-4 border-(--accent) bg-(--accent) text-white shadow-lg"
                                : "border border-t-4 border-txt/10 border-t-(--accent) bg-panel shadow-sm hover:border-(--accent)"
                            }`}
                          >
                            <span className="flex-1 px-3.5 pt-3.5 pb-3">
                              <span
                                className={`hd block leading-tight font-extrabold break-words ${
                                  head.length > 8 ? "text-base" : "text-2xl sm:text-3xl"
                                }`}
                              >
                                {head}
                              </span>
                              {[sub, item.note].filter(Boolean).map((line) => (
                                <span
                                  key={line}
                                  className={`mt-1 block text-[11px] leading-snug ${isSelected ? "text-bg/75" : "text-mut"}`}
                                >
                                  {line}
                                </span>
                              ))}
                            </span>
                            <span
                              className={`relative flex items-center justify-between gap-2 border-t-2 border-dashed px-3.5 py-2.5 text-sm font-bold ${
                                isSelected ? "border-bg/30" : "border-(--accent)/30 bg-(--accent)/8 text-(--accent)"
                              }`}
                            >
                              {/* Dua lekukan sobekan voucher */}
                              <span aria-hidden="true" className="absolute -top-[9px] -left-2 h-4 w-4 rounded-full border border-txt/10 bg-bg" />
                              <span aria-hidden="true" className="absolute -top-[9px] -right-2 h-4 w-4 rounded-full border border-txt/10 bg-bg" />
                              {rp(item.price)}
                              {isSelected ? <span aria-hidden="true">✓</span> : null}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="card hidden p-6 lg:sticky lg:top-24 lg:row-start-3 lg:block">
          <p className="text-sm font-bold">
            <span className="text-(--accent)">3.</span> Ringkasan
          </p>

          <div className="mt-3 grid gap-2 rounded-xl bg-txt/5 p-4 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-mut">Produk</span>
              <span className="font-bold text-right">{selectedItem?.name ?? "-"}</span>
            </div>
            <div className="flex justify-between gap-3 border-t border-txt/10 pt-2">
              <span className="text-mut">{targetLabel}</span>
              <span className="font-bold text-right">{target || "-"}</span>
            </div>
            <div className="flex justify-between gap-3 border-t border-txt/10 pt-2">
              <span className="text-mut">Total</span>
              <span className="hd text-xl font-bold text-lime">
                {rp(selectedItem?.price ?? 0)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={openPayment}
            className="mt-5 w-full cursor-pointer rounded-full bg-lime py-3.5 font-bold text-bg transition hover:brightness-95"
          >
            Bayar sekarang
          </button>

          {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
        </div>
      </main>

      {/* Action bar mobile: pilih produk + total selalu kelihatan tanpa scroll jauh */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        {error ? (
          <p className="mx-5 mb-2 rounded-xl bg-danger/12 px-3 py-2 text-center text-xs text-danger">
            {error}
          </p>
        ) : null}

        <div className="border-t border-txt/10 bg-bg/95 px-5 py-3 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs text-mut">
                {selectedItem?.name ?? "Belum ada produk dipilih"}
              </p>
              <p className="hd text-xl font-bold text-lime">{rp(selectedItem?.price ?? 0)}</p>
            </div>
            <button
              type="button"
              onClick={openPayment}
              className="shrink-0 cursor-pointer rounded-full bg-lime px-7 py-3 font-bold text-bg transition hover:brightness-95"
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
    </>
  );
}
