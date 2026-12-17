import { ImageResponse } from "next/og";
import { FLOWER_PATH } from "@/components/Logo";

export const alt = "ZERO · zero waste. 100% modular.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#EE6E00",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        color: "#24160D",
      }}
    >
      <svg width="140" height="143" viewBox="0 0 370 377">
        <path d={FLOWER_PATH} fill="#24160D" fillRule="evenodd" />
      </svg>
      <div style={{ fontSize: 96, fontWeight: 900, marginTop: 40, letterSpacing: -2 }}>ZERO</div>
      <div style={{ fontSize: 44, marginTop: 10 }}>zero waste. 100% modular.</div>
    </div>,
    size,
  );
}
