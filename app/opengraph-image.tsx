import { ImageResponse } from "next/og";

export const alt = "스케일메이커 SCALEMAKER — AI 바이브코딩 · 클로드코드 오프라인 강의";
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
          justifyContent: "space-between",
          background: "#0c0a17",
          backgroundImage: "linear-gradient(135deg, #211a3d 0%, #0c0a17 55%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              gap: 5,
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#17122a",
              padding: 12,
            }}
          >
            <div style={{ display: "flex", width: 7, height: 12, borderRadius: 3, background: "rgba(167,139,250,0.6)" }} />
            <div style={{ display: "flex", width: 7, height: 21, borderRadius: 3, background: "rgba(167,139,250,0.8)" }} />
            <div style={{ display: "flex", width: 7, height: 32, borderRadius: 3, background: "#a78bfa" }} />
          </div>
          <div style={{ display: "flex", fontSize: 34, fontFamily: "monospace", fontWeight: 700, letterSpacing: -0.5 }}>
            <span style={{ color: "#a78bfa" }}>SCALE</span>
            <span style={{ color: "#ffffff" }}>MAKER</span>
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontFamily: "monospace",
              color: "#a78bfa",
              letterSpacing: 1,
            }}
          >
            AI 바이브코딩 · 클로드코드 오프라인 강의
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.15,
              letterSpacing: -1,
            }}
          >
            시작하고, 고도화한다
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#a7adb8", lineHeight: 1.5 }}>
            클로드코드 설치부터 홈페이지 제작, 마케팅 자동화 워크플로우까지
          </div>
        </div>

        {/* footer bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 22, fontFamily: "monospace", color: "#7c768d" }}>
            소수정예 · 오프라인 원데이 실전 강의
          </div>
          <div style={{ display: "flex", width: 220, height: 6, borderRadius: 3, background: "#a78bfa" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
