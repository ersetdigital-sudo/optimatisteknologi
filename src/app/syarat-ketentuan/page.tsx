import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  alternates: { canonical: "/syarat-ketentuan" },
};

export default function SyaratKetentuanPage() {
  return (
    <LegalPage
      title="Syarat & Ketentuan"
      intro={`Dengan melakukan pemesanan di situs ${SITE.name}, Anda menyetujui ketentuan berikut.`}
      sections={[
        {
          title: "Layanan kami",
          body: [
            `${SITE.name} menjual produk digital melalui situs ini:`,
            ["Pulsa dan paket data", "Token listrik PLN prabayar", "Isi saldo e-wallet", "Top up game", "Pembayaran iuran BPJS Kesehatan"],
            "Pembelian dapat dilakukan tanpa mendaftar akun.",
          ],
        },
        {
          title: "Pemesanan dan pembayaran",
          body: [
            [
              "Pilih layanan, isi nomor atau ID tujuan, lalu pilih produk.",
              "Harga, biaya layanan (bila ada), dan total ditampilkan sebelum Anda membayar.",
              "Pembayaran dilakukan dengan memindai QRIS yang tampil di layar.",
              "Selesaikan pembayaran sebelum batas waktu yang tertera. Pesanan yang melewati batas waktu dianggap batal.",
            ],
          ],
        },
        {
          title: "Pemrosesan pesanan",
          body: [
            "Pesanan diproses setelah admin memverifikasi pembayaran. Status pesanan dapat dipantau di halaman Cek Transaksi menggunakan nomor pesanan.",
            "Gangguan pada operator, PLN, penyedia e-wallet, penerbit game, atau BPJS dapat menunda pemrosesan.",
          ],
        },
        {
          title: "Tanggung jawab pembeli",
          body: [
            [
              "Memastikan nomor, ID pelanggan, atau ID game yang diisi sudah benar.",
              "Produk digital yang sudah terkirim ke tujuan yang salah akibat kesalahan pengisian tidak dapat dibatalkan.",
              "Menyimpan nomor pesanan dan bukti pembayaran.",
              "Tidak menggunakan layanan ini untuk penipuan atau kegiatan lain yang melanggar hukum.",
            ],
          ],
        },
        {
          title: "Pengembalian dana",
          body: ["Ketentuan pengembalian dana diatur di halaman Kebijakan Pengembalian Dana."],
        },
        {
          title: "Merek dagang",
          body: ["Nama dan logo operator, penyedia e-wallet, dan game adalah milik pemiliknya masing-masing."],
        },
        {
          title: "Perubahan dan hukum yang berlaku",
          body: [
            "Ketentuan ini dapat diperbarui, dan versi yang berlaku adalah yang tampil di halaman ini. Ketentuan ini tunduk pada hukum Republik Indonesia.",
          ],
        },
      ]}
    />
  );
}
