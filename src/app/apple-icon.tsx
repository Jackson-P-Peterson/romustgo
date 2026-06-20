import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#040406",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ height: 14, width: "100%", background: "#E11D48" }} />
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#E11D48",
            fontSize: 56,
            fontWeight: 800,
            letterSpacing: -2,
          }}
        >
          RMG
        </div>
      </div>
    ),
    { ...size }
  );
}
