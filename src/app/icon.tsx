import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
        <div style={{ height: 4, width: "100%", background: "#E11D48" }} />
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#E11D48",
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: -0.5,
          }}
        >
          RMG
        </div>
      </div>
    ),
    { ...size }
  );
}
