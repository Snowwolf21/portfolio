import { ImageResponse } from "next/og";

export const alt = "Akinkunmi Adeyinka – Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0d1218",
          color: "#e8edf3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#42d9c0", letterSpacing: 2 }}>
          FULL-STACK ENGINEER · FRONTEND-FOCUSED
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 20 }}>
          Akinkunmi Adeyinka
        </div>
        <div
          style={{
            fontSize: 36,
            color: "#a0adbc",
            marginTop: 28,
            maxWidth: 900,
            lineHeight: 1.35,
          }}
        >
          Mechanical engineer turned full-stack engineer. I build dashboards and
          internal tools that make operations cheaper.
        </div>
      </div>
    ),
    size
  );
}
