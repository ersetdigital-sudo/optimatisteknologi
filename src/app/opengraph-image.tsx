import { ImageResponse } from "next/og";
import { SITE } from "@/data/site";

export const alt = "Optimatisteknologi — Bayar & Isi Ulang Digital";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#004643",
          color: "#F0EDE5",
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 700 }}>{SITE.name}</div>
        <div style={{ marginTop: 40, fontSize: 80, display: "flex", flexDirection: "column" }}>
          <span>Isi ulang apa saja,</span>
          <span style={{ color: "#9FE0D0" }}>dari satu tempat.</span>
        </div>
        <div style={{ marginTop: 40, fontSize: 30, color: "#B4CEC8" }}>
          Pulsa · Paket Data · Token PLN · E-Wallet · Game · BPJS
        </div>
      </div>
    ),
    size,
  );
}
