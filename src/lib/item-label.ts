/** Pecah nama produk jadi angka besar di kartu + keterangan: "Pulsa 5rb" -> "5rb" / "Pulsa". */
export function itemLabel(name: string): { head: string; sub: string } {
  const match =
    name.match(/\d+(?:,\d+)? ?GB/) ??
    name.match(/\d+(?:[.,]\d+)?(?:rb|jt)$/) ??
    // Mata uang game ("86 Diamond" -> "86"); "1 bulan" tetap utuh.
    name.match(/^\d[\d.]*(?:\+\d+)?(?= (?!bulan))/);
  if (!match) return { head: name, sub: "" };

  const sub = (name.slice(0, match.index) + name.slice(match.index! + match[0].length))
    .replace(/\s{2,}/g, " ")
    .trim();
  return { head: match[0], sub };
}

/** Untuk tampilan saja (nama di database tetap): "Pulsa 5rb" -> "Pulsa 5.000". */
export function fullAmount(text: string): string {
  return text.replace(/(\d+(?:[.,]\d+)?)(rb|jt)\b/g, (_match, value: string, unit: string) =>
    (Number(value.replace(",", ".")) * (unit === "rb" ? 1_000 : 1_000_000)).toLocaleString("id-ID"),
  );
}
