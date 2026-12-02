import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Kebijakan Pengembalian Dana",
  alternates: { canonical: "/pengembalian-dana" },
};

export default function PengembalianDanaPage() {
  return (
    <LegalPage
      title="Kebijakan Pengembalian Dana"
      intro={`Ketentuan pengembalian dana untuk transaksi di ${SITE.name}.`}
      sections={[
        {
          title: "Dana dikembalikan bila",
          body: [
            [
              "Pembayaran sudah diterima tetapi pesanan tidak dapat diproses.",
              "Pesanan dinyatakan gagal dan produk tidak terkirim.",
              "Terjadi pembayaran ganda atau jumlah yang dibayar melebihi total pesanan.",
            ],
          ],
        },
        {
          title: "Dana tidak dikembalikan bila",
          body: [
            [
              "Produk sudah berhasil terkirim sesuai pesanan, termasuk token atau voucher yang sudah diberikan.",
              "Nomor atau ID tujuan salah diisi oleh pembeli dan produk sudah terkirim.",
            ],
          ],
        },
        {
          title: "Cara mengajukan",
          body: [
            "Hubungi layanan pelanggan paling lambat 7 x 24 jam sejak transaksi, dengan menyertakan:",
            ["Nomor pesanan", "Bukti pembayaran", "Penjelasan singkat masalahnya"],
          ],
        },
        {
          title: "Waktu proses",
          body: [
            "Pengajuan diperiksa paling lama 2 hari kerja. Bila disetujui, dana dikirim paling lama 7 hari kerja ke rekening atau e-wallet atas nama pembayar.",
          ],
        },
      ]}
    />
  );
}
