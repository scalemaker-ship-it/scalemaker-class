import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border-soft">
      <div className="container-x py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 font-black tracking-tight text-lg">
              <Logo className="h-8 w-8" />
              <span className="mono text-go">SCALE</span>
              <span className="mono">MAKER</span>
            </div>
            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              AI 바이브코딩으로 배우는 클로드코드 강의. 클로드코드 설치부터 홈페이지 제작, 마케팅 자동화 워크플로우까지 끝까지 가는 소수정예 AI 오프라인 강의.
            </p>
          </div>
          <div className="flex gap-14 text-sm">
            <div className="flex flex-col gap-3">
              <span className="text-text-dim text-xs font-semibold tracking-wider">강의</span>
              <Link href="/apply?course=start" className="text-text-muted hover:text-text">스타트반</Link>
              <Link href="/apply?course=pro" className="text-text-muted hover:text-text">고도화반</Link>
              <Link href="/status" className="text-text-muted hover:text-text">신청조회</Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-text-dim text-xs font-semibold tracking-wider">문의</span>
              <a href="#faq" className="text-text-muted hover:text-text">자주 묻는 질문</a>
              <span className="text-text-muted">카카오톡 채널</span>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border-soft pt-6 text-xs text-text-dim md:flex-row md:items-center md:justify-between">
          <span>스케일메이커(SCALEMAKER) · 대표 : 김이슬 · © 2026 All rights reserved.</span>
          <span className="mono">made with Claude Code</span>
        </div>
      </div>
    </footer>
  );
}
