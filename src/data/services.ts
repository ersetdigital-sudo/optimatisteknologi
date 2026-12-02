export const STEPS = [
  {
    title: "Pilih layanan",
    desc: "Tentukan kebutuhan Anda: pulsa, paket data, token PLN, e-wallet, game, atau BPJS.",
  },
  {
    title: "Masukkan nomor tujuan",
    desc: "Isi nomor HP, ID pelanggan, atau ID game, lalu pilih nominal yang diinginkan.",
  },
  {
    title: "Bayar dengan QRIS",
    desc: "Scan kode QRIS menggunakan m-banking atau e-wallet apa pun. Total harga tampil sebelum bayar.",
  },
  {
    title: "Transaksi berhasil",
    desc: "Pesanan diproses setelah pembayaran diverifikasi. Simpan nomor pesanan untuk melacak status.",
  },
] as const;

export const FAQS = [
  {
    q: "Apakah saya perlu membuat akun?",
    a: "Tidak. Anda bisa langsung bertransaksi tanpa registrasi. Cukup simpan nomor pesanan untuk mengecek status transaksi.",
  },
  {
    q: "Metode pembayaran apa saja yang tersedia?",
    a: "Pembayaran menggunakan QRIS, sehingga bisa dilakukan melalui aplikasi m-banking dan e-wallet yang mendukung QRIS.",
  },
  {
    q: "Berapa lama transaksi diproses?",
    a: "Pesanan diproses setelah admin memverifikasi pembayaran. Statusnya bisa dipantau di halaman Lacak Pesanan.",
  },
  {
    q: "Bagaimana jika saldo atau token belum masuk?",
    a: "Cek status melalui menu Lacak Pesanan menggunakan nomor pesanan Anda. Jika masih terkendala, hubungi customer service kami.",
  },
  {
    q: "Apakah ada biaya tambahan?",
    a: "Tidak ada biaya tersembunyi. Harga yang tampil sebelum pembayaran adalah total yang Anda bayar.",
  },
] as const;
