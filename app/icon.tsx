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
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 3,
          background: "#17122a",
          borderRadius: 7,
          padding: 7,
        }}
      >
        <div style={{ display: "flex", width: 4, height: 7, borderRadius: 2, background: "rgba(167,139,250,0.6)" }} />
        <div style={{ display: "flex", width: 4, height: 12, borderRadius: 2, background: "rgba(167,139,250,0.8)" }} />
        <div style={{ display: "flex", width: 4, height: 18, borderRadius: 2, background: "#a78bfa" }} />
      </div>
    ),
    { ...size },
  );
}
