import Header from "../components/Header";
import Footer from "../components/Footer";
import StatusClient from "./StatusClient";

export const metadata = {
  title: "신청 조회 — 스케일메이커 SCALEMAKER",
  description: "접수번호로 신청 상태를 확인하세요.",
};

export default function StatusPage() {
  return (
    <>
      <Header />
      <main className="container-x py-12 md:py-16">
        <div className="mx-auto max-w-xl">
          <h1 className="text-3xl font-black tracking-tight">신청 조회</h1>
          <p className="mt-2 text-text-muted">신청 시 발급받은 접수번호로 상태를 확인합니다.</p>
          <StatusClient />
        </div>
      </main>
      <Footer />
    </>
  );
}
