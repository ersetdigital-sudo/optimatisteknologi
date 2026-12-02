# Optimatisteknologi

Pulsa, paket data, token PLN, e-wallet, top up game, dan iuran BPJS. Bayar pakai QRIS,
pesanan diproses admin. Next.js (App Router), TypeScript, Tailwind CSS v4, Supabase.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

- Env: lihat `.env.example`.
- Katalog tampilan: `src/data/products.ts`. Produk muncul hanya bila ada produk aktif di database
  dengan nama `"<grup> · <item>"`; harga diambil dari database.
- Dashboard admin: `/admin` (unggah QRIS di Pengaturan).
