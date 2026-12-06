import { ImageResponse } from "next/og";

export const alt = "Kerusi ILMU: pendidikan pengundi untuk anak muda Malaysia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Jalur bendera Malaysia: tiga bahagian sama lebar di sepanjang atas imej.
const JALUR_BIRU = "#010066";
const JALUR_KUNING = "#FFCC00";
const JALUR_MERAH = "#CC0001";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          position: "relative",
          padding: "0 90px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 16,
            display: "flex",
          }}
        >
          <div style={{ width: "33.33%", height: "100%", background: JALUR_BIRU }} />
          <div style={{ width: "33.33%", height: "100%", background: JALUR_KUNING }} />
          <div style={{ width: "33.34%", height: "100%", background: JALUR_MERAH }} />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            color: JALUR_BIRU,
            fontSize: 140,
            lineHeight: 1,
          }}
        >
          <span style={{ fontWeight: 300 }}>kerusi</span>
          <span style={{ fontWeight: 800, color: JALUR_MERAH }}>ILMU</span>
        </div>

        <div
          style={{
            marginTop: 28,
            display: "flex",
            fontSize: 52,
            lineHeight: 1.2,
            color: JALUR_BIRU,
          }}
        >
          <span>Undi Pertama, </span>
          <span style={{ background: JALUR_KUNING, padding: "0 12px" }}>
            Dengan Yakin.
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: 90,
            fontSize: 28,
            color: "#6B7280",
          }}
        >
          kerusi-ilmu.vercel.app · BM | EN
        </div>
      </div>
    ),
    { ...size },
  );
}
