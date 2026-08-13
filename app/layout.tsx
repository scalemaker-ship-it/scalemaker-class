import type { Metadata } from "next";
import { Noto_Sans_KR, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_KR({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const SITE = "CODE:GO — 클로드코드 스타트반 · 고도화반";
const DESC =
  "시작하고, 고도화한다. 클로드코드 하나를 스타트반에서 첫 배포까지, 고도화반에서 자동화 시스템까지. 오늘 만들고 오늘 배포하는 오프라인 원데이 실전 강의.";

export const metadata: Metadata = {
  title: SITE,
  description: DESC,
  openGraph: {
    title: SITE,
    description: DESC,
    type: "website",
  },
  metadataBase: new URL("https://code-go.vercel.app"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${noto.variable} ${mono.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
