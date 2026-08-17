import type { Metadata } from "next";
import { Noto_Sans_KR, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ScrollMotion from "./components/ScrollMotion";
import FloatingApplyBar from "./components/FloatingApplyBar";

// Mark the page motion-ready before paint so reveal targets hide without a
// flash of visible content. Skipped when JS is off → content stays visible.
const MOTION_INIT = `try{document.documentElement.setAttribute('data-motion','1')}catch(e){}`;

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

const SITE = "스케일메이커(SCALEMAKER) — 클로드코드 설치부터 홈페이지 제작까지, AI 바이브코딩 오프라인 강의";
const DESC =
  "AI 바이브코딩으로 배우는 클로드코드 강의 스케일메이커(SCALEMAKER). 클로드코드 설치, 홈페이지 제작, 마케팅 자동화 워크플로우까지 하루 만에 실습하는 소수정예 AI 오프라인 강의입니다.";
const KEYWORDS = [
  "클로드코드",
  "클로드코드 강의",
  "클로드코드 설치",
  "AI 바이브코딩",
  "바이브코딩 강의",
  "바이브코딩",
  "홈페이지 제작",
  "AI 홈페이지 제작",
  "마케팅 자동화",
  "마케팅 자동화 워크플로우",
  "AI 오프라인 강의",
  "AI 강의",
  "클로드코드 배포",
  "GitHub Actions 자동화",
  "스케일메이커",
  "SCALEMAKER",
];

export const metadata: Metadata = {
  title: SITE,
  description: DESC,
  keywords: KEYWORDS,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: SITE,
    description: DESC,
    type: "website",
    url: "/",
    siteName: "스케일메이커 SCALEMAKER",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE,
    description: DESC,
  },
  metadataBase: new URL("https://godohwa.vercel.app"),
};

const COURSE_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://godohwa.vercel.app/#org",
      name: "스케일메이커 SCALEMAKER",
      alternateName: "SCALEMAKER",
      url: "https://godohwa.vercel.app",
      founder: { "@type": "Person", name: "김이슬" },
      description: "AI 바이브코딩·클로드코드 오프라인 실전 강의를 운영하는 스케일메이커(SCALEMAKER).",
    },
    {
      "@type": "Course",
      name: "클로드코드 스타트반",
      description: "클로드코드 설치부터 바이브코딩, 홈페이지 제작·배포까지 배우는 원데이 오프라인 강의.",
      provider: { "@type": "Organization", name: "스케일메이커 SCALEMAKER", sameAs: "https://godohwa.vercel.app" },
      offers: { "@type": "Offer", price: "200000", priceCurrency: "KRW", availability: "https://schema.org/InStock" },
    },
    {
      "@type": "Course",
      name: "클로드코드 고도화반",
      description: "마케팅 자동화 워크플로우, GitHub Actions 자동화 시스템 구축까지 배우는 원데이 심화 강의.",
      provider: { "@type": "Organization", name: "스케일메이커 SCALEMAKER", sameAs: "https://godohwa.vercel.app" },
      offers: { "@type": "Offer", price: "700000", priceCurrency: "KRW", availability: "https://schema.org/InStock" },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${noto.variable} ${mono.variable} h-full`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_INIT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(COURSE_JSONLD) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingApplyBar />
        <ScrollMotion />
      </body>
    </html>
  );
}
