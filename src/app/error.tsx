"use client";

import { useEffect } from "react";

/** Pengganti layar bawaan "This page couldn't load": pesan jelas plus kode untuk dilaporkan. */
export default function ErrorPage({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-xl px-5 py-16">
      <div className="card p-6">
        <h1 className="text-2xl font-extrabold">Halaman gagal dimuat</h1>
        <p className="mt-2 text-mut">
          Coba muat ulang. Kalau kamu sedang membayar, jangan bayar dua kali: cek dulu di menu Lacak Pesanan.
        </p>
        {/* Muat ulang penuh supaya berkas situs yang baru ikut terambil. */}
        <button type="button" onClick={() => window.location.reload()} className="btn mt-5 bg-yellow">
          Muat ulang
        </button>
        <p className="mt-5 text-xs break-all text-mut">Kode: {error.digest ?? error.message.slice(0, 200)}</p>
      </div>
    </main>
  );
}
