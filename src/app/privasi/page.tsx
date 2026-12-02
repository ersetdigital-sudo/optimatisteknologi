import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  alternates: { canonical: "/privasi" },
};

export default function PrivasiPage() {
  return (
    <LegalPage
      title="Kebijakan Privasi"
      intro={`Halaman ini menjelaskan data apa yang diproses ${SITE.name} saat Anda bertransaksi dan untuk apa data itu dipakai.`}
      sections={[
        {
          title: "Data yang kami proses",
          body: [
            [
              "Nomor HP, ID pelanggan, nomor meter, atau ID game tujuan.",
              "Produk, nominal, metode pembayaran, kode promo, nomor pesanan, dan waktu transaksi.",
              "Data teknis seperti alamat IP dan jenis peramban, yang dapat dicatat oleh penyedia hosting.",
            ],
            "Kami tidak meminta kata sandi, PIN, atau kode OTP Anda.",
          ],
        },
        {
          title: "Penggunaan data",
          body: [
            ["Memproses dan mengirim pesanan.", "Memverifikasi pembayaran.", "Menangani pertanyaan dan keluhan.", "Memenuhi kewajiban hukum."],
          ],
        },
        {
          title: "Pihak yang menerima data",
          body: [
            "Data dibagikan seperlunya kepada penyedia produk atau operator untuk mengirim pesanan, penyedia hosting dan basis data, serta pihak berwenang bila diwajibkan hukum. Kami tidak menjual data Anda.",
          ],
        },
        {
          title: "Penyimpanan dan keamanan",
          body: [
            "Data transaksi disimpan selama diperlukan untuk pencatatan dan kewajiban hukum. Akses ke data transaksi dibatasi untuk admin yang masuk dengan akun.",
          ],
        },
        {
          title: "Cookie",
          body: ["Situs ini tidak memasang cookie iklan. Cookie dipakai untuk sesi masuk admin."],
        },
        {
          title: "Hak Anda",
          body: [
            "Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, Anda dapat meminta akses, perbaikan, atau penghapusan data pribadi Anda dengan menghubungi kami dan menyertakan nomor pesanan.",
          ],
        },
      ]}
    />
  );
}
