import { Suspense } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ApplyClient from "./ApplyClient";

export const metadata = {
  title: "신청하기 — 스케일메이커 SCALEMAKER",
  description: "클로드코드 스타트반·고도화반 회차를 선택하고 신청하세요.",
};

export default function ApplyPage() {
  return (
    <>
      <Header />
      <main className="container-x py-12 md:py-16">
        <Suspense fallback={<div className="text-text-muted">불러오는 중…</div>}>
          <ApplyClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
