"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Loader2, Pencil, QrCode, Save } from "../../icons";
import { PageHero } from "../ui/PageHero";
import { Toggle } from "../ui/Toggle";
import { BrandMark } from "../ui/BrandMark";
import { RupiahInput } from "../ui/RupiahInput";
import { ImageUpload } from "./ImageUpload";
import { useToast } from "../providers/ToastProvider";
import { saveSettingsAction } from "../../data/actions/settings";
import {
  DEADLINE_OPTIONS,
  MAX_PENDING_OPTIONS,
  paymentLogoLabel,
} from "../../constants";
import { toNumber } from "../../lib/format";
import { onlyDigits } from "../../lib/utils";
import type {
  AdminBrand,
  PaymentMethodRow,
  SettingsDraft,
} from "../../types";

type MethodState = {
  id: string;
  nama: string;
  fee: string;
  aktif: boolean;
};

export function SettingsView({
  brand,
  paymentMethods,
}: {
  brand: AdminBrand;
  paymentMethods: PaymentMethodRow[];
}) {
  const router = useRouter();
  const toast = useToast();
  const [nama, setNama] = useState(brand.nama);
  const [tagline, setTagline] = useState(brand.tagline ?? "");
  const [wa, setWa] = useState(brand.wa_cs ?? "");
  const [logoUrl, setLogoUrl] = useState<string | null>(brand.logo_url);
  const [qrisUrl, setQrisUrl] = useState<string | null>(brand.qris_image_url);
  const [batas, setBatas] = useState(brand.batas_bayar_menit);
  const [maks, setMaks] = useState(brand.maks_order_pending);
  const [methods, setMethods] = useState<MethodState[]>(
    paymentMethods.map((method) => ({
      id: method.id,
      nama: method.nama,
      fee: String(Math.round(toNumber(method.biaya_admin))),
      aktif: method.aktif,
    })),
  );
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);
  // Toko yang sudah punya QRIS dibuka terkunci (tombolnya "Edit").
  const [editing, setEditing] = useState(!brand.qris_image_url);

  const deadlineOptions = DEADLINE_OPTIONS.some(
    (option) => option.value === batas,
  )
    ? DEADLINE_OPTIONS
    : [...DEADLINE_OPTIONS, { value: batas, label: `${batas} menit` }];

  const pendingOptions = MAX_PENDING_OPTIONS.includes(maks)
    ? MAX_PENDING_OPTIONS
    : [...MAX_PENDING_OPTIONS, maks];

  function updateMethod(id: string, patch: Partial<MethodState>) {
    setMethods((current) =>
      current.map((method) =>
        method.id === id ? { ...method, ...patch } : method,
      ),
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!nama.trim()) {
      toast.error("Nama brand wajib diisi.");
      return;
    }
    if (wa && onlyDigits(wa).length < 8) {
      toast.error("Nomor WhatsApp CS tidak valid.");
      return;
    }

    const draft: SettingsDraft = {
      nama: nama.trim(),
      tagline: tagline.trim(),
      warna_utama: brand.warna_utama ?? "#111111",
      wa_cs: wa,
      batas_bayar_menit: batas,
      maks_order_pending: maks,
      logo_url: logoUrl,
      qris_image_url: qrisUrl,
      paymentMethods: methods.map((method) => ({
        id: method.id,
        biaya_admin: Number(onlyDigits(method.fee) || 0),
        aktif: method.aktif,
      })),
    };

    setPending(true);
    const result = await saveSettingsAction(draft);
    setPending(false);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success(result.message);
    setEditing(false);
    router.refresh();
  }

  return (
    <div className="adm-page adm-settings">
      <PageHero
        icon={CreditCard}
        title="Pembayaran & Brand"
        subtitle="QRIS, info toko, dan aturan transaksi"
        actions={
          // key berbeda: tombol Edit tidak boleh berubah jadi tombol submit saat diklik.
          editing ? (
            <button
              key="simpan"
              type="submit"
              form="adm-settings-form"
              className="adm-btn"
              disabled={pending || uploading}
            >
              {pending ? (
                <Loader2 size={18} className="adm-spin" />
              ) : (
                <Save size={18} />
              )}
              {pending ? "Menyimpan..." : "Simpan"}
            </button>
          ) : (
            <button
              key="edit"
              type="button"
              className="adm-btn adm-btn-out"
              onClick={() => setEditing(true)}
            >
              <Pencil size={18} />
              Edit
            </button>
          )
        }
      />

      <form id="adm-settings-form" onSubmit={handleSubmit}>
        <fieldset className="adm-settings-fields" disabled={!editing || pending}>
          <section className="adm-card">
            <h2>Pembayaran</h2>
            <div className="adm-qris-row">
              <div className="adm-qris-preview">
                {qrisUrl ? (
                  <img src={qrisUrl} alt="Gambar QRIS brand" />
                ) : (
                  <QrCode size={34} />
                )}
              </div>
              <div className="adm-qris-actions">
                <b>{qrisUrl ? "QRIS terpasang" : "QRIS belum diupload"}</b>
                {editing && (
                  <>
                    <ImageUpload
                      kind="qris"
                      label={qrisUrl ? "Ganti gambar" : "Upload QRIS"}
                      disabled={pending}
                      onUploaded={setQrisUrl}
                      onUploadingChange={setUploading}
                    />
                    <span className="adm-hint">PNG atau JPG, maks 2 MB</span>
                  </>
                )}
              </div>
            </div>

            <div className="adm-pm-list">
              {methods.length === 0 ? (
                <p className="adm-hint">Belum ada metode bayar.</p>
              ) : (
                methods.map((method) => (
                  <div className="adm-pm-row" key={method.id}>
                    <span className="adm-pm-logo">
                      {paymentLogoLabel(method.nama)}
                    </span>
                    <span className="adm-pm-main">
                      <b>{method.nama}</b>
                      <span className="adm-pm-fee">
                        <span>Biaya admin</span>
                        <span className="adm-input-group adm-input-group-sm">
                          <span>Rp</span>
                          <RupiahInput
                            value={method.fee}
                            onValueChange={(fee) =>
                              updateMethod(method.id, { fee })
                            }
                            aria-label={`Biaya admin ${method.nama}`}
                          />
                        </span>
                      </span>
                    </span>
                    <Toggle
                      checked={method.aktif}
                      onChange={(aktif) => updateMethod(method.id, { aktif })}
                      label={`${method.aktif ? "Nonaktifkan" : "Aktifkan"} ${method.nama}`}
                    />
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="adm-card">
            <h2>Toko</h2>
            <div className="adm-logo-row">
              <BrandMark
                name={nama || brand.nama}
                logoUrl={logoUrl}
                color={brand.warna_utama}
                size="lg"
              />
              {editing && (
                <>
                  <ImageUpload
                    kind="logo"
                    label="Ganti logo"
                    disabled={pending}
                    small
                    onUploaded={setLogoUrl}
                    onUploadingChange={setUploading}
                  />
                  <span className="adm-hint">Persegi, maks 2 MB</span>
                </>
              )}
            </div>
            <div className="adm-brand-fields">
              <label className="adm-field">
                <span>Nama brand</span>
                <input
                  value={nama}
                  onChange={(event) => setNama(event.target.value)}
                  required
                />
              </label>
              <label className="adm-field">
                <span>WhatsApp CS</span>
                <input
                  type="tel"
                  value={wa}
                  onChange={(event) => setWa(event.target.value)}
                  placeholder="08xxxxxxxxxx"
                  inputMode="tel"
                />
              </label>
              <label className="adm-field adm-field-wide">
                <span>Tagline</span>
                <input
                  value={tagline}
                  onChange={(event) => setTagline(event.target.value)}
                  placeholder="Semua pembayaran digital, satu tempat"
                />
              </label>
            </div>
            <details className="adm-wa-example">
              <summary>Contoh pesan konfirmasi ke WhatsApp</summary>
              <p>
                {`Halo CS ${nama}, saya ingin konfirmasi pembayaran:
Kode referensi: REF-${brand.kode_ref}-000001
Produk: Token PLN 100.000
Total: Rp101.500`}
              </p>
            </details>
          </section>

          <section className="adm-card adm-rules-card">
            <h2>Aturan transaksi</h2>
            <div className="adm-rule-row">
              <span className="adm-rule-copy">
                <b>Batas waktu bayar</b>
                <small>Lewat dari ini transaksi batal otomatis</small>
              </span>
              <select
                className="adm-select"
                aria-label="Batas waktu bayar"
                value={batas}
                onChange={(event) => setBatas(Number(event.target.value))}
              >
                {deadlineOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="adm-rule-row">
              <span className="adm-rule-copy">
                <b>Batas transaksi belum bayar</b>
                <small>Per nomor tujuan, biar tidak dispam</small>
              </span>
              <select
                className="adm-select"
                aria-label="Batas transaksi belum bayar"
                value={maks}
                onChange={(event) => setMaks(Number(event.target.value))}
              >
                {pendingOptions.map((value) => (
                  <option key={value} value={value}>
                    {value} transaksi
                  </option>
                ))}
              </select>
            </div>
          </section>
        </fieldset>
      </form>
    </div>
  );
}
