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
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 14,
          background: "#17122a",
          padding: 42,
        }}
      >
        <div style={{ display: "flex", width: 22, height: 38, borderRadius: 8, background: "rgba(167,139,250,0.6)" }} />
        <div style={{ display: "flex", width: 22, height: 66, borderRadius: 8, background: "rgba(167,139,250,0.8)" }} />
        <div style={{ display: "flex", width: 22, height: 96, borderRadius: 8, background: "#a78bfa" }} />
      </div>
    ),
    { ...size },
  );
}
