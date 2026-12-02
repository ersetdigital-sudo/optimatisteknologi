/** Format angka ke Rupiah, contoh: 6500 -> "Rp 6.500" */
export function rp(value: number): string {
  return "Rp " + Number(value).toLocaleString("id-ID");
}

/** Format angka tanpa simbol mata uang */
export function num(value: number): string {
  return Number(value).toLocaleString("id-ID");
}

/** Format tanggal Indonesia */
export function formatDateTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
