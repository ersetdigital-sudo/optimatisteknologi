import type { ProductItem } from "@/types";
import { itemLabel } from "@/lib/item-label";

export type Highlight = "Termurah" | "Paling hemat";

/** Jumlah isi dari angka di kartu: "1.412" -> 1412, "5rb" -> 5000, "1jt" -> 1000000, "300+30" -> 330. */
function quantity(head: string): number | null {
  const money = head.match(/^(\d+(?:[.,]\d+)?)(rb|jt)$/);
  if (money) return Number(money[1].replace(",", ".")) * (money[2] === "rb" ? 1_000 : 1_000_000);
  if (!/^\d[\d.]*(\+\d+)?$/.test(head)) return null;
  return head.split("+").reduce((sum, part) => sum + Number(part.replaceAll(".", "")), 0);
}

/**
 * Sorotan yang dihitung dari harga, bukan klaim penjualan.
 * "Paling hemat" = harga per satuan terendah di antara produk dengan satuan yang sama
 * (paket data tidak ikut karena masa aktifnya berbeda-beda).
 */
export function highlights(items: ProductItem[]): Map<number, Highlight> {
  const out = new Map<number, Highlight>();
  if (items.length < 3) return out;

  const cheapest = items.reduce((best, item, i) => (item.price < items[best].price ? i : best), 0);
  out.set(cheapest, "Termurah");

  const comparable = items.flatMap((item, index) => {
    const { head, sub } = itemLabel(item.name);
    const qty = head.endsWith("GB") ? null : quantity(head);
    return qty && sub ? [{ index, sub, rate: item.price / qty }] : [];
  });
  const unit = comparable[0]?.sub;
  const same = comparable.filter((entry) => entry.sub === unit);
  if (same.length >= 3) {
    const best = same.reduce((a, b) => (b.rate < a.rate ? b : a));
    out.set(best.index, "Paling hemat");
  }
  return out;
}
